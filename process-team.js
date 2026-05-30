const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const DOWNLOADS = 'C:/Users/Usuario/Downloads';
const OUT_DIR = path.join(__dirname, 'team');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR);

// Source → output slug. Per-person crop position when the smart-crop fails.
// position values: sharp.strategy.attention (default smart), 'top','right','left','center','centre'
const PEOPLE = [
  { src: 'Julen Gonzalez.jpeg', out: 'julen.jpg',  pos: 'attention' },
  { src: 'Cintia Rosado.jpeg',  out: 'cintia.jpg', pos: 'attention' },
  { src: 'Dani Rosado.jpeg',    out: 'dani.jpg',   pos: 'attention' },
  { src: 'Laura Ramirez.jpeg',  out: 'laura.jpg',  pos: 'attention' },
];

// Target portrait: 3:4 aspect — 900x1200 = print-quality crop for retina cards.
const W = 900, H = 1200;

(async () => {
  for (const p of PEOPLE) {
    const input = path.join(DOWNLOADS, p.src);
    const output = path.join(OUT_DIR, p.out);

    // Pipeline:
    // 1) Resize with smart-crop ("attention") to keep the face framed.
    // 2) Use lanczos3 kernel for clean upscale/downscale.
    // 3) Sharpen subtly (sigma 0.8, m1 1, m2 2) for clean facial detail.
    // 4) Modulate: a touch more saturation + slight brightness, gentle.
    // 5) Normalise to widen the dynamic range a bit (subtle).
    // 6) Export as high-quality progressive JPEG.

    // 0) Auto-detectar y recortar márgenes blancos (algunos originales vienen
    //    con bandas blancas a los lados/arriba/abajo que rompen el smart-crop).
    let pipeline = sharp(input);
    const { data, info } = await pipeline.clone().raw().toBuffer({ resolveWithObject: true });
    const { width, height, channels } = info;
    const isWhite = (r, g, b) => r > 245 && g > 245 && b > 245;
    const rowIsWhite = y => {
      let count = 0;
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * channels;
        if (isWhite(data[i], data[i+1], data[i+2])) count++;
      }
      return count / width > 0.95;
    };
    const colIsWhite = x => {
      let count = 0;
      for (let y = 0; y < height; y++) {
        const i = (y * width + x) * channels;
        if (isWhite(data[i], data[i+1], data[i+2])) count++;
      }
      return count / height > 0.95;
    };
    let minX = 0, maxX = width - 1, minY = 0, maxY = height - 1;
    while (minX < maxX && colIsWhite(minX)) minX++;
    while (maxX > minX && colIsWhite(maxX)) maxX--;
    while (minY < maxY && rowIsWhite(minY)) minY++;
    while (maxY > minY && rowIsWhite(maxY)) maxY--;
    const cropW = maxX - minX + 1;
    const cropH = maxY - minY + 1;
    if (cropW < width || cropH < height) {
      console.log(`  · márgenes blancos detectados, recortando a ${cropW}x${cropH}`);
      pipeline = pipeline.extract({ left: minX, top: minY, width: cropW, height: cropH });
    }

    const position = p.pos === 'attention' ? sharp.strategy.attention : p.pos;
    await pipeline
      .resize({
        width: W,
        height: H,
        fit: 'cover',
        position,
        kernel: sharp.kernel.lanczos3,
      })
      .modulate({ brightness: 1.03, saturation: 1.10 })
      .sharpen({ sigma: 0.9, m1: 1.0, m2: 2.0 })
      .jpeg({ quality: 92, progressive: true, mozjpeg: true })
      .toFile(output);

    const stat = fs.statSync(output);
    console.log(`✓ ${p.out}  ${W}x${H}  ${(stat.size/1024).toFixed(1)}kb`);
  }
})().catch(e => { console.error(e); process.exit(1); });
