// Uso local (não roda no deploy): node scripts/optimize-images.mjs
// Requer sharp disponível (npm i -g sharp ou NODE_PATH). Lê _raw/ e grava em assets/img/.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const RAW = '_raw', OUT = 'assets/img';
mkdirSync(OUT, { recursive: true });

// As fotos verticais da matéria vêm com bordas desfocadas: recorta só a área nítida.
const sharpBand = { left: 500, top: 0, width: 1560, height: 1440 };

const photos = [
  { src: 'nd.jpg', name: 'recepcao', widths: [640, 1280, 1920] },
  // A fachada tem uma cruz luminosa "24h" no alto à direita: recorte remove, pois o horário não está confirmado.
  { src: 'nd-1.jpg', name: 'fachada', crop: { left: 500, top: 0, width: 1300, height: 1440 }, widths: [640, 1100, 1300] },
  { src: 'nd-2.jpg', name: 'letreiro', crop: sharpBand, widths: [640, 1100] },
  { src: 'nd-4.jpg', name: 'cuidado', crop: sharpBand, widths: [640, 1100] },
  { src: 'katia.png', name: 'dra-katia', widths: [500], flatten: '#8d8f90' },
];

for (const p of photos) {
  for (const w of p.widths) {
    let img = sharp(`${RAW}/${p.src}`);
    if (p.crop) img = img.extract(p.crop);
    if (p.flatten) img = img.flatten({ background: p.flatten });
    img = img.resize({ width: w, withoutEnlargement: true });
    await img.clone().avif({ quality: 52 }).toFile(`${OUT}/${p.name}-${w}.avif`);
    await img.clone().webp({ quality: 72 }).toFile(`${OUT}/${p.name}-${w}.webp`);
    await img.clone().jpeg({ quality: 76, mozjpeg: true }).toFile(`${OUT}/${p.name}-${w}.jpg`);
  }
}

// Logo oficial sem alteração, só redimensionado.
await sharp(`${RAW}/logo.png`).resize({ height: 160 }).png({ compressionLevel: 9 }).toFile(`${OUT}/logo-chubaci.png`);
await sharp(`${RAW}/logo.png`).resize({ height: 160 }).webp({ quality: 90 }).toFile(`${OUT}/logo-chubaci.webp`);

// Ícones a partir do logo oficial, centralizado em quadrado.
const square = (s) => sharp(`${RAW}/logo.png`).resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
await square(32).png().toFile('assets/icons/favicon-32.png');
await square(180).flatten({ background: '#FFFDF9' }).png().toFile('assets/icons/apple-touch-icon.png');
await square(512).png().toFile('assets/icons/icon-512.png');

// Imagem de compartilhamento 1200x630.
await sharp(`${RAW}/nd.jpg`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}/og-image.jpg`);
console.log('ok');
