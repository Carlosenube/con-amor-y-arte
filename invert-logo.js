const sharp = require('sharp');
const path = require('path');

const INPUT = path.join(__dirname, 'logo.png');
const OUTPUT = path.join(__dirname, 'logo-white.png');

(async () => {
  const img = sharp(INPUT);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const a = data[i + 3];

    // For visible pixels: keep red/coral shades roughly, turn dark text white.
    const isDark = (r + g + b) < 280; // mostly black
    if (isDark && a > 10) {
      out[i] = 255; out[i + 1] = 255; out[i + 2] = 255;
    } else {
      out[i] = r; out[i + 1] = g; out[i + 2] = b;
    }
    out[i + 3] = a;
  }

  await sharp(out, { raw: { width, height, channels } })
    .png({ compressionLevel: 9 })
    .toFile(OUTPUT);

  console.log(`Logo blanco guardado en ${OUTPUT}`);
})().catch(e => { console.error(e); process.exit(1); });
