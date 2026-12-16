import { getCollection } from 'astro:content';

/** Projets publiés (brouillon: false), triés par « ordre » puis par date récente. */
export async function projetsPublies() {
  const tous = await getCollection('projets', ({ data }) => !data.brouillon);
  return tous.sort((a, b) => a.data.ordre - b.data.ordre || b.data.date.getTime() - a.data.date.getTime());
}

/** Entrées homelab publiées, même tri. */
export async function homelabPublie() {
  const tous = await getCollection('homelab', ({ data }) => !data.brouillon);
  return tous.sort((a, b) => a.data.ordre - b.data.ordre || b.data.date.getTime() - a.data.date.getTime());
}

/** Libellés des domaines de compétences (voir competences.yaml). */
export const DOMAINES: Record<string, { libelle: string }> = {
  administrer: { libelle: 'Administrer' },
  connecter: { libelle: 'Connecter' },
  programmer: { libelle: 'Programmer' },
  securiser: { libelle: 'Sécuriser' },
};
