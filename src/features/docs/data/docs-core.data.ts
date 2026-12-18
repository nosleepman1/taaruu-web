import type { DocArticle } from '../schemas/doc.schema';

export const DOCS_CORE_PART_1: readonly DocArticle[] = [
  {
    slug: 'getting-started',
    group: 'overview',
    title: { en: 'Getting Started', fr: 'Démarrage rapide' },
    description: {
      en: 'Understand what Taaruu enforces and bootstrap your first Antigravity or Claude Code project in under two minutes.',
      fr: 'Comprenez ce que Taaruu impose et initialisez votre premier projet Antigravity ou Claude Code en moins de deux minutes.',
    },
    sections: [
      {
        id: 'what-is-taaruu',
        title: { en: 'What Taaruu solves', fr: 'Ce que Taaruu résout' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'AI coding assistants default to generic boilerplate: loose any types, hardcoded localStorage JWTs, monolithic forms, and raw emoji UI clutter. Taaruu replaces guesswork with deterministic engineering rules, progressive-disclosure skills, and live PreToolUse hooks.',
              fr: 'Les assistants IA génèrent souvent du code générique : typage any, tokens JWT en localStorage, formulaires monolithiques et emojis UI. Taaruu remplace l’improvisation par des règles strictes, des skills ciblés et des hooks PreToolUse en temps réel.',
            },
          },
          {
            type: 'callout',
            tone: 'tip',
            title: { en: 'Dogfooded Proof', fr: 'Preuve par l’exemple' },
            body: {
              en: 'This documentation site itself was bootstrapped with taaruu init + taaruu scaffold and scores 100/100 (Grade A) on taaruu doctor.',
              fr: 'Ce site de documentation a lui-même été initialisé avec taaruu init + taaruu scaffold et obtient 100/100 (Grade A) sur taaruu doctor.',
            },
          },
        ],
      },
      {
        id: 'quick-start',
        title: { en: 'Two-minute workflow', fr: 'Parcours en deux minutes' },
        blocks: [
          {
            type: 'code',
            label: 'Terminal',
            code: 'npx create-next-app@latest my-app --ts --tailwind --eslint --app --src-dir --use-npm\ncd my-app\ntaaruu doctor .\ntaaruu init --profile frontend-nextjs --target both --dest .\ntaaruu scaffold base --stack nextjs --dest .\ntaaruu scaffold ui --stack nextjs --dest .',
          },
          {
            type: 'list',
            items: {
              en: [
                'taaruu detect inspects React, Next.js App Router, or Expo dependencies and tsconfig strictness.',
                'taaruu init installs rules, 12 skills, 6 specialist agents, and bilingual hooks into .agents/ and .claude/.',
                'taaruu scaffold generates zero-any Result unions, Zod env validation, HttpOnly/SecureStore clients, and tactile UI primitives.',
              ],
              fr: [
                'taaruu detect analyse React, Next.js App Router ou Expo et le mode strict de TypeScript.',
                'taaruu init installe les règles, 12 skills, 6 agents spécialisés et les hooks dans .agents/ et .claude/.',
                'taaruu scaffold génère Result sans any, validation env Zod, clients auth HttpOnly/SecureStore et primitives UI tactiles.',
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'installation',
    group: 'overview',
    title: { en: 'Installation', fr: 'Installation' },
    description: {
      en: 'Install Taaruu globally with a single curl or PowerShell command, via Claude Code /plugin marketplace, or locally in one project.',
      fr: 'Installez Taaruu globalement en une commande curl ou PowerShell, via Claude Code /plugin, ou localement dans un projet.',
    },
    sections: [
      {
        id: 'zero-clone-posix',
        title: { en: 'macOS & Linux (One-liner)', fr: 'macOS & Linux (Ligne unique)' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'Downloads the signed GitHub release archive, installs the taaruu binary into ~/.local/bin, and wires Antigravity & Claude Code automatically without cloning the repo.',
              fr: 'Télécharge l’archive GitHub, installe le binaire taaruu dans ~/.local/bin et configure automatiquement Antigravity et Claude Code sans cloner le dépôt.',
            },
          },
          {
            type: 'code',
            label: 'sh',
            code: 'curl -fsSL https://taaruu.abdallahdiouf.xyz/install.sh | sh',
          },
        ],
      },
      {
        id: 'zero-clone-windows',
        title: { en: 'Windows PowerShell', fr: 'Windows PowerShell' },
        blocks: [
          {
            type: 'code',
            label: 'PowerShell',
            code: 'irm https://taaruu.abdallahdiouf.xyz/install.ps1 | iex',
          },
        ],
      },
      {
        id: 'npm-npx',
        title: { en: 'Official npm Package (npx / Global)', fr: 'Package officiel npm (npx / Global)' },
        blocks: [
          {
            type: 'code',
            label: 'npm / npx',
            code: 'npx taaruu doctor .\nnpx taaruu init --dest .\nnpm install -g taaruu',
          },
        ],
      },
      {
        id: 'claude-plugin',
        title: { en: 'Claude Code Plugin Marketplace', fr: 'Claude Code Plugin Marketplace' },
        blocks: [
          {
            type: 'code',
            label: 'Claude Code',
            code: '/plugin marketplace add nosleepman1/taaruu\n/plugin install taaruu@taaruu',
          },
          {
            type: 'callout',
            tone: 'note',
            title: { en: 'Non-destructive global install', fr: 'Installation globale non-destructive' },
            body: {
              en: 'Taaruu writes under dedicated plugin namespaces and prefixes so existing ECC skills, rules, and hooks stay intact.',
              fr: 'Taaruu s’installe dans des espaces dédiés afin de ne jamais écraser vos skills, règles ou hooks ECC existants.',
            },
          },
        ],
      },
    ],
  },
];
