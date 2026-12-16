// Règle du site : un passage marqué [À compléter], [à confirmer], [à préciser],
// [à vérifier] ou [À faire] n'est jamais affiché. Il est retiré au moment de la
// compilation et listé dans la console (« Masqué : … ») pour savoir ce qui manque.

// Le marqueur peut être entouré de ** (gras) et ses crochets échappés (\[ … \]).
// Exemples reconnus : [À compléter : …], [à confirmer], [niveau à préciser], [À faire : …].
export const MARQUEUR =
  /\s*(\*\*)?\\?\[[^\]]*?(?:compléter|confirmer|préciser|vérifier|à faire)[^\]]*?\\?\](\*\*)?/gi;

// Un marqueur placé dans des parenthèses rend toute la parenthèse incertaine :
// « Français (langue maternelle [à vérifier]) » devient « Français ».
const EN_PARENTHESES = new RegExp(`\\s*\\([^()]*?${MARQUEUR.source.replace(/^\\s\*/, '')}[^()]*?\\)`, 'gi');

const dejaSignale = new Set();

export function signaler(texte, origine = '') {
  const cle = `${origine}|${texte.trim()}`;
  if (dejaSignale.has(cle)) return;
  dejaSignale.add(cle);
  console.warn(`[portfolio] Masqué${origine ? ` (${origine})` : ''} : ${texte.trim()}`);
}

/** Retire les marqueurs d'un texte et renvoie le texte nettoyé. */
export function nettoyer(texte, origine = '') {
  if (typeof texte !== 'string') return texte;
  return texte
    .replace(EN_PARENTHESES, (m) => {
      signaler(m, origine);
      return '';
    })
    .replace(MARQUEUR, (m) => {
      signaler(m, origine);
      return '';
    })
    .replace(/\s+([.,])/g, '$1') // en français, on garde l'espace avant : ; ! ?
    .replace(/ ([:;!?»])/g, '\u00a0$1') // … mais insécable, pour qu'il ne passe pas seul à la ligne
    .replace(/« /g, '«\u00a0')
    .trim();
}

/** Vrai si le texte ne contient plus rien d'utile une fois nettoyé. */
export function estVide(texte) {
  return !nettoyer(texte ?? '').replace(/[\s.*_·—-]/g, '');
}
