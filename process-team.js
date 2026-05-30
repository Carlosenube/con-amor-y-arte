const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const DOWNLOADS = 'C:/Users/Usuario/Downloads';
const OUT_DIR = path.join(__dirname, 'team');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR);

// Source → output slug
const PEOPLE = [
  { src: 'Julen Gonzalez.jpeg', out: 'julen.jpg' },
  { src: 'Cintia Rosado.jpeg',  out: 'cintia.jpg' },
  { src: 'Dani Rosado.jpeg',    out: 'dani.jpg' },
  { src: 'Laura Ramirez.jpeg',  out: 'laura.jpg' },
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

    await sharp(input)
      .resize({
        width: W,
        height: H,
        fit: 'cover',
        position: sharp.strategy.attention,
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
