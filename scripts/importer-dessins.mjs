// Copie les dessins de ../ressource/dessins/ dans src/assets/dessins/ au format WebP
// (1600 px de large au maximum). Les originaux ne sont jamais modifiés.
// Lancer : npm run dessins
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const source = process.env.DESSINS_SOURCE ? new URL('file:///' + process.env.DESSINS_SOURCE.replace(/\\/g, '/').replace(/\/?$/, '/')) : new URL('../../ressource/dessins/', import.meta.url);
const cible = new URL('../src/assets/dessins/', import.meta.url);
const extensions = /\.(jpe?g|png|webp|tiff?)$/i;

let fichiers = [];
try {
  fichiers = (await readdir(source)).filter((f) => extensions.test(f));
} catch {
  console.log('Dossier ressource/dessins/ introuvable : rien à importer.');
  process.exit(0);
}
if (fichiers.length === 0) {
  console.log('ressource/dessins/ est vide : la galerie reste masquée.');
  process.exit(0);
}
await mkdir(cible, { recursive: true });
for (const f of fichiers) {
  const nom = parse(f).name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
  await sharp(join(source.pathname.replace(/^\/([A-Z]:)/, '$1'), f))
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(join(cible.pathname.replace(/^\/([A-Z]:)/, '$1'), `${nom}.webp`));
  console.log(`importé : ${f} → src/assets/dessins/${nom}.webp`);
}
