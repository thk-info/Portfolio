// Génère public/globe/terre.json : le contour des terres émergées (Natural Earth 1:110m,
// domaine public, via le paquet world-atlas), simplifié pour le globe de l'accueil.
// À lancer une seule fois (ou après une mise à jour de world-atlas) : npm run terre
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const topo = JSON.parse(await readFile(require.resolve('world-atlas/land-110m.json'), 'utf8'));
const terre = feature(topo, topo.objects.land);

// Liste d'anneaux [[lon, lat], …], coordonnées arrondies au dixième de degré.
const anneaux = [];
for (const f of terre.features ?? [terre]) {
  const g = f.geometry;
  const polygones = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const poly of polygones) {
    for (const anneau of poly) {
      const r = anneau.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
      if (r.length >= 4) anneaux.push(r);
    }
  }
}

await mkdir(new URL('../public/globe/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/globe/terre.json', import.meta.url), JSON.stringify(anneaux));
const points = anneaux.reduce((n, a) => n + a.length, 0);
console.log(`terre.json : ${anneaux.length} contours, ${points} points.`);
