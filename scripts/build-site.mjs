// Genera _site/ con sólo lo que se publica (sin node_modules, src ni scripts).
// Lo usan Cloudflare Pages, Vercel y el workflow de GitHub Pages: `npm run build:site`.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';

const OUT = '_site';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
for (const f of readdirSync('.')) if (f.endsWith('.html')) cpSync(f, `${OUT}/${f}`);
for (const d of ['assets', 'data']) cpSync(d, `${OUT}/${d}`, { recursive: true });
if (existsSync('_headers')) cpSync('_headers', `${OUT}/_headers`); // cabeceras de Cloudflare Pages
writeFileSync(`${OUT}/.nojekyll`, ''); // GitHub Pages: servir tal cual
console.log('Sitio generado en', OUT);
