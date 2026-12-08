/** Minimal static server that behaves like GitHub Pages (real 404 status, base path). For e2e tests only. */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const root = 'dist';
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
const port = Number(process.env.PORT ?? 4321);
const types: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2' };

async function resolve(url: string): Promise<string | null> {
  const path = decodeURIComponent(new URL(url, 'http://x').pathname);
  if (!path.startsWith(`${base}/`)) return null;
  const file = join(root, normalize(path.slice(base.length)).replace(/^(\.\.[/\\])+/, ''));
  for (const f of [file, join(file, 'index.html')]) if ((await stat(f).catch(() => null))?.isFile()) return f;
  return null;
}

createServer(async (req, res) => {
  const file = await resolve(req.url ?? '/');
  const status = file ? 200 : 404;
  const target = file ?? join(root, '404.html');
  res.writeHead(status, { 'Content-Type': types[extname(target)] ?? 'application/octet-stream' });
  res.end(await readFile(target));
}).listen(port, () => console.log(`serving ${root} at http://localhost:${port}${base}/`));
