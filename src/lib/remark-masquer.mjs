// Plugin remark : applique la règle des marqueurs aux fichiers Markdown
// (projets, homelab). Il retire les marqueurs, puis les paragraphes devenus
// vides, puis les sections (## titre) qui n'ont plus aucun contenu.
import { MARQUEUR, signaler } from './marqueurs.mjs';

const TEST = new RegExp(MARQUEUR.source, 'i');

function texteDe(noeud) {
  if (noeud.type === 'text' || noeud.type === 'inlineCode') return noeud.value;
  return (noeud.children ?? []).map(texteDe).join('');
}

function nettoyerEnfants(parent, origine) {
  if (!parent.children) return;
  parent.children = parent.children.filter((enfant) => {
    // Un bloc en gras/italique qui n'est qu'un marqueur : on le retire en entier.
    if ((enfant.type === 'strong' || enfant.type === 'emphasis') && TEST.test(texteDe(enfant))) {
      signaler(texteDe(enfant), origine);
      return false;
    }
    if (enfant.type === 'text') {
      enfant.value = enfant.value.replace(new RegExp(MARQUEUR.source, 'gi'), (m) => {
        signaler(m, origine);
        return '';
      });
    }
    nettoyerEnfants(enfant, origine);
    return true;
  });
  // Recolle les morceaux de texte voisins et retire l'espace laissé avant la ponctuation.
  const fusion = [];
  for (const n of parent.children) {
    const prec = fusion[fusion.length - 1];
    if (n.type === 'text' && prec?.type === 'text') prec.value += n.value;
    else fusion.push(n);
  }
  for (const n of fusion) if (n.type === 'text') n.value = n.value
    .replace(/\s+([.,])/g, '$1')
    // Typographie française : espace insécable avant : ; ! ? » et après «, pour qu'ils ne passent pas seuls à la ligne.
    .replace(/ ([:;!?»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0');
  const dernier = fusion[fusion.length - 1];
  if (dernier?.type === 'text' && parent.type === 'paragraph') dernier.value = dernier.value.replace(/\s+$/, '');
  parent.children = fusion;
}

// Une image compte comme du contenu (ex. un schéma seul dans sa partie).
const aUneImage = (noeud) => noeud.type === 'image' || (noeud.children ?? []).some(aUneImage);
const estVide = (noeud) => !aUneImage(noeud) && !texteDe(noeud).replace(/[\s.*_·—-]/g, '');

export function remarkMasquerMarqueurs() {
  return (arbre, fichier) => {
    const origine = (fichier?.path ?? '').split(/[\\/]/).slice(-2).join('/');
    nettoyerEnfants(arbre, origine);

    // Paragraphes et éléments de liste vides.
    const purger = (parent) => {
      if (!parent.children) return;
      parent.children = parent.children.filter((n) => {
        purger(n);
        if (['paragraph', 'listItem', 'list'].includes(n.type) && estVide(n)) return false;
        return true;
      });
    };
    purger(arbre);

    // Sections ## sans contenu.
    const enfants = arbre.children;
    const resultat = [];
    for (let i = 0; i < enfants.length; i++) {
      const n = enfants[i];
      if (n.type === 'heading') {
        let j = i + 1;
        while (j < enfants.length && !(enfants[j].type === 'heading' && enfants[j].depth <= n.depth)) j++;
        const contenu = enfants.slice(i + 1, j);
        if (contenu.every((c) => c.type === 'heading' || estVide(c))) {
          i = j - 1;
          continue;
        }
      }
      resultat.push(n);
    }
    arbre.children = resultat;
  };
}
