import { marked } from 'marked';
import fs from 'node:fs';
import path from 'node:path';
import { nettoyer, estVide } from './marqueurs.mjs';

export { nettoyer, estVide };

/** Ajoute le préfixe du site (/Portfolio) à un lien interne. */
export function lien(chemin: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(chemin)) return chemin;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${chemin.replace(/^\//, '')}`;
}

/** Texte des fichiers de données → HTML : retire les marqueurs puis interprète **gras**, *italique*, liens. */
export function md(texte: string | undefined, origine = 'données'): string {
  if (!texte) return '';
  return marked.parseInline(nettoyer(texte, origine)) as string;
}

/** Garde seulement les éléments dont le texte n'est pas vide après nettoyage. */
export function visibles<T>(liste: T[] | undefined, texte: (x: T) => string): T[] {
  return (liste ?? []).filter((x) => !estVide(texte(x)));
}

/** Vrai si le fichier existe dans public/ (par exemple le CV). */
export function fichierPublicExiste(chemin: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', chemin.replace(/^\//, '')));
}
