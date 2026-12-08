// Runs after `vite build`. Writes one HTML file per route with that page's
// title, description, canonical and Open Graph tags, plus a noindex 404.html.
// The app itself is unchanged: every file loads the same JavaScript bundle.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pages } from '../src/data/seo.js';
import { renderHead } from '../src/lib/pageHead.js';

const dist = new URL('../dist/', import.meta.url).pathname;
const shell = readFileSync(join(dist, 'index.html'), 'utf8');

for (const path of Object.keys(pages)) {
  const dir = path === '/' ? dist : join(dist, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderHead(shell, path));
}
writeFileSync(join(dist, '404.html'), renderHead(shell, null));

console.log(`prerender: ${Object.keys(pages).length} pages + 404.html`);
