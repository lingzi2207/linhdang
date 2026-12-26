// `npm run dev`: dựng web rồi mở tại http://localhost:3000. Tải lại trang là thấy nội dung mới.
import http from 'node:http'; import { execFileSync } from 'node:child_process'; import { readFileSync, existsSync, statSync } from 'node:fs'; import { join, normalize, extname } from 'node:path';
const loai = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'text/xml', '.txt': 'text/plain' };
http.createServer((q, a) => {
  let d = decodeURIComponent(q.url.split('?')[0]);
  if (d === '/' || d === '/en/') try { execFileSync(process.execPath, ['build.mjs']); } catch (l) { a.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }); return a.end(String(l.stderr || l)); }
  let f = join('dist', normalize('/' + d)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  const co = existsSync(f); a.writeHead(co ? 200 : 404, { 'content-type': loai[co ? extname(f) : '.html'] || 'application/octet-stream' }); a.end(readFileSync(co ? f : 'dist/404.html'));
}).listen(3000, '0.0.0.0', () => console.log('http://localhost:3000'));
