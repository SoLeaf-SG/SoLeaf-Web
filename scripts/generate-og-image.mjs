/**
 * Renders the SoLeaf social preview to public/images/og-image.png (1200×630).
 * Run with `npm run og-image` after editing the artwork or replacing the logo.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const artwork = path.join(root, 'src', 'assets', 'og-image.svg');
const harvest = path.join(root, 'src', 'assets', 'og-harvest.webp');
const logo = path.join(root, 'public', 'logo', '3.png');
const output = path.join(root, 'public', 'images', 'og-image.png');

const photoMask = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="460" height="558"><rect width="460" height="558" rx="24"/></svg>',
);
const photoBuffer = await sharp(harvest)
  .resize(460, 558)
  .composite([{ input: photoMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const logoBuffer = await sharp(logo)
  .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

await sharp(artwork, { density: 144 })
  .resize(1200, 630)
  .composite([
    { input: photoBuffer, left: 704, top: 36 },
    { input: logoBuffer, left: 53, top: 39 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(output);
console.log(`Wrote ${path.relative(root, output)}`);
