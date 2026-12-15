// Capture le premier écran de l'accueil à plusieurs largeurs : node scripts/hero-shot.mjs <dossier> <largeur>x<hauteur>...
import { createRequire } from 'node:module';
import { preview } from 'astro';
const { chromium } = createRequire(import.meta.url)('playwright');
const [dir, ...sizes] = process.argv.slice(2);
const server = await preview({ root: process.cwd(), logLevel: 'silent', server: { port: 4396 } });
const b = await chromium.launch();
for (const size of sizes) {
  const [width, height] = size.split('x').map(Number);
  const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  await p.goto(`http://localhost:${server.port}/`, { waitUntil: 'networkidle' });
  await p.screenshot({ path: `${dir}/hero-${width}.png` });
  await p.close();
}
await b.close(); await server.stop();
