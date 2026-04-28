// Generates icon-192.png and icon-512.png using canvas
// Run: node scripts/generate-icons.js
import { createCanvas } from 'canvas';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

function generateIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#0A0A0A';
  const r = size * 0.2;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  // "F" lettermark in lime
  ctx.fillStyle = '#C8FF00';
  ctx.font = `bold ${Math.round(size * 0.6)}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('F', size / 2, size / 2 + size * 0.03);

  return canvas.toBuffer('image/png');
}

try {
  writeFileSync(join(publicDir, 'icon-192.png'), generateIcon(192));
  console.log('✓ icon-192.png');
  writeFileSync(join(publicDir, 'icon-512.png'), generateIcon(512));
  console.log('✓ icon-512.png');
} catch (e) {
  console.error('canvas package not installed. Run: npm install canvas');
  console.error('Skipping icon generation.');
  process.exit(0);
}
