// Vérifie les liens du site compilé (dossier dist/) :
// - liens internes : la page ou le fichier doit exister ;
// - liens externes vers GitHub (dépôts des projets) : ils doivent répondre.
// Usage : npm run build && npm run check-links
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASE = '/Portfolio';

if (!fs.existsSync(DIST)) {
  console.error('Lancez d\'abord « npm run build ».');
  process.exit(1);
}

const pages = [];
(function parcourir(dossier) {
  for (const f of fs.readdirSync(dossier, { withFileTypes: true })) {
    const p = path.join(dossier, f.name);
    if (f.isDirectory()) parcourir(p);
    else if (f.name.endsWith('.html')) pages.push(p);
  }
})(DIST);

const existe = (url) => {
  const sansBase = decodeURI(url.split(/[?#]/)[0]).replace(new RegExp(`^${BASE}`), '') || '/';
  const cible = path.join(DIST, sansBase);
  return fs.existsSync(cible) && (fs.statSync(cible).isFile() || fs.existsSync(path.join(cible, 'index.html')))
    || fs.existsSync(`${cible}.html`);
};

let erreurs = 0;
const externes = new Set();
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('#') || url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('data:')) continue;
    if (/^https?:/.test(url)) { externes.add(url); continue; }
    if (!url.startsWith(BASE)) {
      console.error(`✗ ${path.relative(DIST, page)} : lien sans le préfixe ${BASE} → ${url}`);
      erreurs++;
    } else if (!existe(url)) {
      console.error(`✗ ${path.relative(DIST, page)} : lien cassé → ${url}`);
      erreurs++;
    }
  }
}

for (const url of externes) {
  if (!/github\.com|linkedin\.com/.test(url)) continue;
  try {
    const r = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    // LinkedIn refuse souvent les robots (999) : on ne le compte pas comme cassé.
    if (r.status >= 400 && r.status !== 999 && !url.includes('linkedin')) {
      console.error(`✗ lien externe ${r.status} → ${url}`);
      erreurs++;
    } else console.log(`✓ ${r.status} ${url}`);
  } catch (e) {
    console.warn(`? impossible de joindre ${url} (${e.message})`);
  }
}

console.log(`\n${pages.length} pages vérifiées, ${erreurs} lien(s) cassé(s).`);
process.exit(erreurs ? 1 : 0);
