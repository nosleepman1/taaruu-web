import type { DocArticle } from '../schemas/doc.schema';

export const DOCS_CRAFT_PART_2: readonly DocArticle[] = [
  {
    slug: 'auth-architecture',
    group: 'architecture',
    title: { en: 'Architecture & Auth Security', fr: 'Architecture & Sécurité Auth' },
    description: {
      en: 'Feature-Sliced modularity, NestJS HttpOnly cookie alignment, single-flight refresh queues, and Expo SecureStore isolation.',
      fr: 'Modularité Feature-Sliced, alignement cookies HttpOnly NestJS, file refresh single-flight et isolation SecureStore sur Expo.',
    },
    sections: [
      {
        id: 'feature-sliced',
        title: { en: 'Feature-Sliced Modularity', fr: 'Modularité Feature-Sliced' },
        blocks: [
          {
            type: 'code',
            label: 'Directory Layout',
            code: 'src/\n├── app/                 # Thin route entrypoints only\n├── features/<domain>/   # api/, schemas/, hooks/, components/, views/, index.ts\n└── shared/              # api/http-client.ts, lib/env.ts, stores/, types/, ui/',
          },
          {
            type: 'paragraph',
            text: {
              en: 'Features never import internal paths from another feature. Cross-feature communication goes strictly through each feature’s public index.ts barrel or shared primitives.',
              fr: 'Une feature n’importe jamais l’intérieur d’une autre feature. Toute interaction passe par son barrel public index.ts ou par src/shared/.',
            },
          },
        ],
      },
      {
        id: 'single-flight-auth',
        title: { en: 'Single-Flight /auth/refresh Queue', fr: 'File Single-Flight /auth/refresh' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'On Web (Next.js / React), NestJS sets HttpOnly; Secure; SameSite=Lax cookies and http-client.ts executes requests with credentials: "include". When concurrent requests hit 401, a shared refreshInFlight promise calls /auth/refresh once before replaying queued calls.',
              fr: 'Sur le web, NestJS émet des cookies HttpOnly; Secure; SameSite=Lax et http-client.ts envoie credentials: "include". En cas de 401 simultanés, une promesse partagée refreshInFlight rafraîchit la session une seule fois avant de rejouer les requêtes.',
            },
          },
          {
            type: 'callout',
            tone: 'warning',
            title: { en: 'Zustand Security Rule', fr: 'Règle de sécurité Zustand' },
            body: {
              en: 'Never persist JWT tokens inside Zustand, localStorage, or sessionStorage. Keep Zustand strictly for in-memory UI state and non-sensitive user metadata.',
              fr: 'Ne persistez jamais de tokens JWT dans Zustand, localStorage ou sessionStorage. Limitez Zustand à l’état UI et aux métadonnées non sensibles en mémoire.',
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'extending',
    group: 'architecture',
    title: { en: 'Extending Domains (NestJS)', fr: 'Étendre Taaruu (NestJS & Plus)' },
    description: {
      en: 'Add new engineering domains such as backend or devops using the built-in CLI scaffolder and automated 6-gate validation.',
      fr: 'Ajoutez de nouveaux domaines comme backend ou devops grâce au générateur CLI intégré et aux 6 portes CI.',
    },
    sections: [
      {
        id: 'scaffold-domain',
        title: { en: 'Scaffold a new domain', fr: 'Générer un nouveau domaine' },
        blocks: [
          {
            type: 'code',
            label: 'Taaruu Maintainer CLI',
            code: 'node scripts/cli.mjs scaffold domain backend\nnpm run validate && npm test',
          },
          {
            type: 'paragraph',
            text: {
              en: 'scaffolds skills/backend-architecture/SKILL.md, agents/backend-architect.md, profiles/backend-all.json, and immutably registers them in registry.json ready for NestJS APIs, Prisma/TypeORM DALs, and RBAC guards.',
              fr: 'Crée automatiquement skills/backend-architecture/SKILL.md, agents/backend-architect.md, profiles/backend-all.json et met à jour registry.json de façon immuable pour accueillir vos standards NestJS.',
            },
          },
        ],
      },
    ],
  },
];
