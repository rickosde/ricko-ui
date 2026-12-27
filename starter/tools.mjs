import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createReadStream } from 'node:fs';
import { copyFile, mkdir, readdir, realpath, rm, stat } from 'node:fs/promises';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4',
  '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.pdf': 'application/pdf'
};

const ignored = new Set(['dist', 'node_modules', 'tools.mjs', 'package.json', 'package-lock.json']);
const allowed = relative => relative.split(path.sep).every(part => !part.startsWith('.') && !ignored.has(part));
const webFile = relative => allowed(relative) && Object.hasOwn(mime, path.extname(relative).toLowerCase());

async function copyWebFiles(source, target, prefix = '') {
  await mkdir(target, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    const relative = path.join(prefix, entry.name);
    if (!allowed(relative)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) await copyWebFiles(from, to, relative);
    else if (entry.isFile() && webFile(relative)) await copyFile(from, to);
  }
}

async function serve(directory, port) {
  const base = await realpath(directory);
  const server = http.createServer(async (req, res) => {
    try {
      if (!['GET', 'HEAD'].includes(req.method)) {
        res.writeHead(405, { Allow: 'GET, HEAD' }).end();
        return;
      }
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const relative = pathname.replace(/^\/+/, '');
      const requested = path.resolve(base, relative || 'index.html');
      let file = await realpath(requested);
      if (file !== base && !file.startsWith(base + path.sep)) throw new Error('Invalid path');
      if ((await stat(file)).isDirectory()) file = await realpath(path.join(file, 'index.html'));
      const local = path.relative(base, file);
      if (!file.startsWith(base + path.sep) || !webFile(local)) throw new Error('Invalid file');
      const info = await stat(file);
      if (!info.isFile()) throw new Error('Not a file');
      res.writeHead(200, {
        'Content-Type': mime[path.extname(file).toLowerCase()],
        'Content-Length': info.size,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
      });
      if (req.method === 'HEAD') res.end();
      else createReadStream(file).on('error', () => res.destroy()).pipe(res);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    }
  });
  server.listen(port, '127.0.0.1', () => console.log('Ricko UI: http://127.0.0.1:' + port));
}

const command = process.argv[2] || 'dev';
if (command === 'build') {
  await rm(dist, { recursive: true, force: true });
  await copyWebFiles(root, dist);
  await stat(path.join(dist, 'index.html'));
  console.log('Built static website in dist/');
} else if (command === 'dev' || command === 'preview') {
  const port = Number(process.env.PORT || (command === 'preview' ? 4173 : 5173));
  await serve(command === 'preview' ? dist : root, port);
} else {
  console.error('Use npm run dev, npm run build or npm run preview.');
  process.exitCode = 1;
}
