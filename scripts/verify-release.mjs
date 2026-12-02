import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../apps/web/dist/', import.meta.url);
const rootPath = new URL(root).pathname;
const indexPath = join(rootPath, 'index.html');
const html = await readFile(indexPath, 'utf8');
if (!html.includes('Fly Sunnah | Travel with Clarity')) {
  throw new Error('Release check failed: public HTML title is missing.');
}
if (!html.includes('assets/')) {
  throw new Error('Release check failed: Vite asset references are missing.');
}
const assetsPath = join(rootPath, 'assets');
const assets = await readdir(assetsPath);
const js = assets.filter((name) => name.endsWith('.js'));
const css = assets.filter((name) => name.endsWith('.css'));
if (js.length === 0 || css.length === 0) {
  throw new Error('Release check failed: compiled JavaScript or CSS bundle is missing.');
}
for (const name of [...js, ...css]) {
  const file = join(assetsPath, name);
  const info = await stat(file);
  if (!info.isFile() || info.size === 0) {
    throw new Error(`Release check failed: empty or invalid asset: ${name}`);
  }
}
const bundles = await Promise.all(js.map((name) => readFile(join(assetsPath, name), 'utf8')));
const application = bundles.join('\n');
for (const marker of ['Open workspace', 'Travel support, built around you', 'Applicant register']) {
  if (!application.includes(marker)) {
    throw new Error(`Release check failed: expected application content not found: ${marker}`);
  }
}
console.log(`Release verification passed: HTML entrypoint, ${js.length} JS bundle(s), ${css.length} CSS bundle(s), public and workspace content.`);
