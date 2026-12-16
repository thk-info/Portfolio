// Définition des contenus « un fichier Markdown = une entrée ».
// Ajouter un projet : créer src/content/projets/<nom>.md avec l'en-tête ci-dessous.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      type: z.string(),                                  // ex. « Projet réseau »
      resume: z.string(),                                // phrase affichée sur la carte
      date: z.coerce.date(),                             // sert au tri
      periode: z.string().optional(),                    // date affichée dans la fiche
      statut: z.string(),                                // ex. « Terminé », « En cours »
      cadre: z.string().optional(),                      // ex. « en binôme », « stage »
      ordre: z.number().default(99),                     // ordre d'affichage (petit = en premier)
      image: image().optional(),
      image_alt: z.string().optional(),
      outils: z.array(z.string()).default([]),
      competences: z.array(z.string()).default([]),      // administrer, connecter, programmer, securiser
      depot_github: z.string().url().optional().or(z.literal('')),
      reference_sae: z.string().optional(),
      // --- Présentation façon « fiche produit » (page Projets) ---
      photo: image().optional(),                         // photo du projet (fond sombre de préférence)
      photo_alt: z.string().optional(),
      // superpose = texte posé sur la zone vide de la photo ; cote = texte à côté
      disposition: z.enum(['superpose', 'cote']).default('cote'),
      // ovale = fondu en ellipse ; bords = fondu léger sur les quatre bords (image avec du texte)
      fondu: z.enum(['ovale', 'bords']).default('ovale'),
      points: z.array(z.string()).default([]),           // points clés, en mono (ex. « NAT/PAT »)
      // true = projet listé sur « Autres réalisations » au lieu de la page Projets
      autre: z.boolean().default(false),
      // Image en tête de la page du projet seulement (la page Projets garde « photo »)
      visuel_page: image().optional(),
      visuel_page_alt: z.string().optional(),
      // Captures d'écran affichées dans un cadre d'écran (partie « Captures »)
      captures: z.array(z.object({ image: image(), alt: z.string(), legende: z.string() })).default([]),
      ressources: z                                      // partie 06 : liens en plus du dépôt GitHub
        .array(z.object({ texte: z.string(), url: z.string() }))
        .default([]),
      brouillon: z.boolean().default(false),             // true = page non publiée
    }),
});

const homelab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/homelab' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      resume: z.string(),
      date: z.coerce.date(),
      ordre: z.number().default(99),
      image: image().optional(),
      image_alt: z.string().optional(),
      outils: z.array(z.string()).default([]),
      lien: z.string().url().optional().or(z.literal('')),
      brouillon: z.boolean().default(false),
    }),
});

// Stages : une page détaillée par stage (adresse /parcours/<nom-du-fichier>).
const stages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stages' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),                                 // ex. « Stagiaire en informatique, ARTCI »
      type: z.string(),                                  // ex. « Stage en entreprise »
      resume: z.string(),                                // phrase affichée sur la page Parcours
      periode: z.string(),
      lieu: z.string(),
      structure: z.string().optional(),
      outils: z.array(z.string()).default([]),
      photo: image().optional(),
      photo_alt: z.string().optional(),
      photo_reservee: z.string().optional(),             // texte affiché tant que la photo manque
      // Captures d'écran : affichées seulement si true ET si les fichiers sont dans src/assets/stage/
      captures: z.boolean().default(false),
      projet_lie: z.string().optional(),                 // nom du fichier projet relié (ex. checkci)
      brouillon: z.boolean().default(false),
    }),
});

export const collections = { projets, homelab, stages };
