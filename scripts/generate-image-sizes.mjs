// Genera src/data/imageSizes.json con { "/galleries/...jpg": [ancho, alto] }
// para que la grilla de Obras reserve el espacio exacto de cada foto antes de cargarla.
// Uso: node scripts/generate-image-sizes.mjs  (volver a correrlo al agregar fotos)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const galleries = JSON.parse(fs.readFileSync(path.join(root, 'src/data/galleries.json'), 'utf8'));

function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    // SOF0..SOF15 salvo DHT (C4), JPG (C8) y DAC (CC)
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    }
    i += 2 + len;
  }
  return null;
}

function pngSize(buf) {
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

const sizes = {};
let missing = 0;
for (const g of galleries) {
  for (const src of g.images) {
    const file = path.join(root, 'public', src);
    if (!fs.existsSync(file)) { missing++; console.warn('Falta:', src); continue; }
    const buf = fs.readFileSync(file);
    const size = buf[0] === 0x89 ? pngSize(buf) : jpegSize(buf);
    if (size) sizes[src] = size;
    else console.warn('No se pudo medir:', src);
  }
}

fs.writeFileSync(path.join(root, 'src/data/imageSizes.json'), JSON.stringify(sizes) + '\n');
console.log(`OK: ${Object.keys(sizes).length} imágenes medidas, ${missing} faltantes`);
