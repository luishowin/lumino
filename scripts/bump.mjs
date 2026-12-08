// Bump the ?v= cache-buster of the given files everywhere they are referenced, and the offline cache.
// Usage: node scripts/bump.mjs <version> lumino-app/profile.mjs lumino-app/app.css ...
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
const [version, ...files] = process.argv.slice(2);
if (!/^\d+$/.test(version) || !files.length) { console.error('Usage: node scripts/bump.mjs <version> <file>...'); process.exit(1); }
const skip = new Set(['node_modules', '.git', 'test', 'scripts', 'untracked', 'igcse curriculums lumino ref', 'lumino app backgrounds']);
const walk = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name);
  if (skip.has(name)) return [];
  return statSync(path).isDirectory() ? walk(path) : /\.(m?js|html|css|webmanifest)$/.test(name) ? [path] : [];
});
const sources = walk('.');
for (const file of files) {
  const name = basename(file).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(/${name})(\\?v=\\d+)?(?=["'\`)])`, 'g');
  for (const source of sources) {
    const text = readFileSync(source, 'utf8');
    const next = text.replace(pattern, `$1?v=${version}`);
    if (next !== text) { writeFileSync(source, next); console.log(`${source}: ${file} → v${version}`); }
  }
}
const sw = readFileSync('sw.js', 'utf8');
writeFileSync('sw.js', sw.replace(/const CACHE = "lumino-v\d+";/, `const CACHE = "lumino-v${version}";`));
