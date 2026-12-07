// Inlines the built JS and CSS bundle into dist-standalone/index.html so the app can be opened
// by double-clicking the file (browsers block external module scripts on file://).
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'dist-standalone';
const indexPath = join(dir, 'index.html');
let html = readFileSync(indexPath, 'utf8');

const read = (ref) => readFileSync(join(dir, ref.replace(/^\.\//, '')), 'utf8');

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
if (existsSync(join(dir, 'assets'))) rmSync(join(dir, 'assets'), { recursive: true });
console.log(`Standalone build ready: ${indexPath} (${(html.length / 1048576).toFixed(2)} MB)`);
