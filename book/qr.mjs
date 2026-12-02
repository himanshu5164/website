// The QR code that sends a reader of the book to the website. Made offline with the qrcode package,
// so the address never goes to an outside service. Change SITE_URL if the site moves.
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

export const SITE_URL = 'https://dsa-cpp-book.pages.dev';
export const QR_PNG = fileURLToPath(new URL('./site-qr.png', import.meta.url));

// A square SVG of dark modules on white, with the quiet zone a scanner needs around it.
export function qrSvg(url = SITE_URL) {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const n = modules.size;
  const quiet = 4;
  const cells = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (modules.get(y, x)) cells.push(`M${x + quiet} ${y + quiet}h1v1h-1z`);
  const side = n + quiet * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges" role="img" aria-label="QR code for ${url}"><rect width="${side}" height="${side}" fill="#fff"/><path d="${cells.join('')}" fill="#0e3a2e"/></svg>`;
}

// A PNG for the Word edition, which cannot show the SVG.
export async function writeQrPng(url = SITE_URL) {
  await QRCode.toFile(QR_PNG, url, { errorCorrectionLevel: 'M', margin: 4, width: 600, color: { dark: '#0e3a2e', light: '#ffffff' } });
  return QR_PNG;
}
