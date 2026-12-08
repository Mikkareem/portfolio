// Inlines the built JS and CSS bundle into dist-standalone/index.html so the app can be opened
// by double-clicking the file (browsers block external module scripts on file://).
import { readFileSync, writeFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'dist-standalone';
const indexPath = join(dir, 'index.html');
let html = readFileSync(indexPath, 'utf8');

const inlined = [];
const read = (ref) => {
  const rel = ref.replace(/^\.\//, '');
  inlined.push(rel);
  return readFileSync(join(dir, rel), 'utf8');
};

// stylesheets
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, href) => {
  if (/^https?:/.test(href)) return _; // leave remote (fonts) alone
  return `<style>${read(href)}</style>`;
});

// module script -> inline, moved to the end of <body> so #root exists
let scriptTag = '';
html = html.replace(/<script\b[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  const code = read(src).replace(/<\/script/gi, '<\\/script');
  scriptTag += `<script type="module">${code}</script>`;
  return '';
});
if (!scriptTag) throw new Error('No module script found to inline');
// function replacer: the bundle contains `$'` / `$&` sequences that String.replace would otherwise expand
html = html.replace('</body>', () => `${scriptTag}</body>`);

writeFileSync(indexPath, html);
// remove only the files we inlined; fail loudly if anything else is left behind and would be lost
inlined.forEach((f) => rmSync(join(dir, f)));
const assetsDir = join(dir, 'assets');
if (existsSync(assetsDir)) {
  const left = readdirSync(assetsDir);
  if (left.length) console.warn('WARNING: assets left in', assetsDir, left);
  else rmSync(assetsDir, { recursive: true });
}
console.log(`Standalone build ready: ${indexPath} (${(html.length / 1048576).toFixed(2)} MB)`);
