const sharp = require('sharp');
const path = require('path');

const INPUT = 'C:/Users/Usuario/Downloads/WhatsApp Image 2026-05-30 at 02.11.58.jpeg';
const OUTPUT = path.join(__dirname, 'logo.png');

// Background green is roughly RGB(185,211,135). We treat any pixel "green enough"
// as background by checking: green channel is the dominant channel AND
// the pixel is light. A soft alpha falloff prevents jagged edges.

(async () => {
  const img = sharp(INPUT).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Sample center-top corner pixel as reference background
  const bgR = 185, bgG = 211, bgB = 135;

  const out = Buffer.alloc(data.length);

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const a = channels === 4 ? data[i + 3] : 255;

    // Distance from background color in RGB space
    const dr = r - bgR, dg = g - bgG, db = b - bgB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);

    // Detect "green-ish & light" pixels as background.
    // Hard cut for clearly background, soft falloff for edges.
    const isGreenish = g > r && g > b * 0.85 && (r + g + b) > 380;

    let alpha = a;
    if (isGreenish && dist < 55) {
      alpha = 0; // fully transparent background
    } else if (isGreenish && dist < 90) {
      // anti-alias zone: fade alpha
      const t = (dist - 55) / 35; // 0..1
      alpha = Math.round(a * t);
    }

    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    if (channels === 4) out[i + 3] = alpha;
  }

  // Now find bounding box of non-transparent pixels to trim whitespace
  let minX = width, minY = height, maxX = 0, maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels + 3;
      if (out[idx] > 10) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const pad = 20;
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(width - 1, maxX + pad);
  maxY = Math.min(height - 1, maxY + pad);
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  await sharp(out, { raw: { width, height, channels } })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .png({ compressionLevel: 9 })
    .toFile(OUTPUT);

  console.log(`Logo guardado en ${OUTPUT} (${cropW}x${cropH})`);
})().catch(e => { console.error(e); process.exit(1); });
