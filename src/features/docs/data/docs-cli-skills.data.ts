import type { DocArticle } from '../schemas/doc.schema';

export const DOCS_CORE_PART_2: readonly DocArticle[] = [
  {
    slug: 'cli-reference',
    group: 'guides',
    title: { en: 'CLI Reference', fr: 'Référence CLI' },
    description: {
      en: 'Every command in the zero-dependency Node.js ESM CLI: detect, doctor, init, install-global, and multi-stack scaffolding.',
      fr: 'Toutes les commandes de la CLI Node.js ESM sans dépendance : detect, doctor, init, install-global et scaffold.',
    },
    sections: [
      {
        id: 'audit-and-detect',
        title: { en: 'detect & doctor', fr: 'detect & doctor' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'taaruu doctor scans up to 400 files in src/ and app/ and scores the repository from 0 to 100 (Grade A-F) across TypeScript strictness, Zod env coverage, auth security, motion discipline, and file length (<250 lines).',
              fr: 'taaruu doctor analyse jusqu’à 400 fichiers dans src/ et app/ et attribue une note de 0 à 100 (Grade A-F) sur TypeScript strict, Zod env, sécurité auth, motion et taille des fichiers (<250 lignes).',
            },
          },
          {
            type: 'code',
            label: 'Audit',
            code: 'taaruu detect .\ntaaruu doctor .\ntaaruu doctor . --json',
          },
        ],
      },
      {
        id: 'scaffolding',
        title: { en: 'scaffold base, ui & feature', fr: 'scaffold base, ui & feature' },
        blocks: [
          {
            type: 'table',
            headers: {
              en: ['Command', 'Stack options', 'Output'],
              fr: ['Commande', 'Stacks supportées', 'Sortie générée'],
            },
            rows: {
              en: [
                ['taaruu scaffold base', 'react | nextjs | expo', 'Result<T,E>, env.ts, query-client, http-client, safe-action'],
                ['taaruu scaffold ui', 'react | nextjs | expo', 'TactileButton, SkeletonCard, MultiStepForm, SocialAuthButtons'],
                ['taaruu scaffold feature <name>', 'react | nextjs | expo', 'schemas/, api/, hooks/, components/, views/, index.ts'],
              ],
              fr: [
                ['taaruu scaffold base', 'react | nextjs | expo', 'Result<T,E>, env.ts, query-client, http-client, safe-action'],
                ['taaruu scaffold ui', 'react | nextjs | expo', 'TactileButton, SkeletonCard, MultiStepForm, SocialAuthButtons'],
                ['taaruu scaffold feature <nom>', 'react | nextjs | expo', 'schemas/, api/, hooks/, components/, views/, index.ts'],
              ],
            },
          },
          {
            type: 'code',
            label: 'Scaffold Feature',
            code: 'taaruu scaffold feature invoices --stack nextjs --dest .',
          },
        ],
      },
    ],
  },
  {
    slug: 'skills',
    group: 'guides',
    title: { en: 'Skills & Profiles', fr: 'Skills & Profils' },
    description: {
      en: 'Progressive-disclosure markdown skills loaded on demand across React, Next.js App Router, and Expo / React Native.',
      fr: 'Skills Markdown à divulgation progressive chargés à la demande pour React, Next.js App Router et Expo.',
    },
    sections: [
      {
        id: 'progressive-disclosure',
        title: { en: 'How skill routing works', fr: 'Fonctionnement du routage' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'Instead of bloating context windows with 50,000 tokens upfront, Taaruu keeps rules/AGENTS.md compact (~6.6 KB) and routes agents to the exact SKILL.md and reference guide matching the task.',
              fr: 'Au lieu de saturer le contexte dès le démarrage, Taaruu garde rules/AGENTS.md compact (~6,6 Ko) et oriente l’agent vers le SKILL.md exact selon la tâche.',
            },
          },
        ],
      },
      {
        id: 'profiles-table',
        title: { en: 'Available profiles', fr: 'Profils disponibles' },
        blocks: [
          {
            type: 'table',
            headers: {
              en: ['Profile ID', 'Target Stack', 'Included'],
              fr: ['ID du profil', 'Stack cible', 'Contenu'],
            },
            rows: {
              en: [
                ['frontend-all', 'React + Next.js + Expo', 'All 12 skills, 6 agents, 3 hooks'],
                ['frontend-nextjs', 'Next.js App Router', '11 skills (excludes Expo), 6 agents, 3 hooks'],
                ['frontend-react', 'React + Vite SPA', '10 skills, 6 agents, 3 hooks'],
                ['frontend-expo', 'Expo / React Native', '10 skills, 6 agents, 3 hooks'],
              ],
              fr: [
                ['frontend-all', 'React + Next.js + Expo', '12 skills, 6 agents, 3 hooks'],
                ['frontend-nextjs', 'Next.js App Router', '11 skills (hors Expo), 6 agents, 3 hooks'],
                ['frontend-react', 'React + Vite SPA', '10 skills, 6 agents, 3 hooks'],
                ['frontend-expo', 'Expo / React Native', '10 skills, 6 agents, 3 hooks'],
              ],
            },
          },
        ],
      },
    ],
  },
];
