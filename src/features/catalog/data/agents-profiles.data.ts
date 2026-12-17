import type { AgentItem, CliCommandItem, HookItem, ProfileItem } from '../schemas/catalog.schema';

export const TAARUU_AGENTS: readonly AgentItem[] = [
  {
    id: 'taaruu-architect',
    role: { en: 'Frontend Systems Architect', fr: 'Architecte Systèmes Frontend' },
    description: {
      en: 'Designs Feature-Sliced modules, Zod API envelopes, query key factories, and Next.js RSC/DAL boundaries.',
      fr: 'Conçoit l’architecture Feature-Sliced, les contrats Zod, les Query Keys et les frontières RSC/DAL.',
    },
    stacks: ['react', 'nextjs', 'expo'],
    tools: ['Read', 'Write', 'Edit', 'Grep', 'Glob'],
  },
  {
    id: 'taaruu-designer',
    role: { en: 'UI & Design Engineer', fr: 'Ingénieur UI & Design' },
    description: {
      en: 'Applies 60-30-10 sector palettes, single focal accents, concentric radii, tactile motion, and multi-step forms.',
      fr: 'Applique les palettes 60-30-10, l’accent focal unique, le motion tactile et les formulaires multi-étapes.',
    },
    stacks: ['react', 'nextjs', 'expo'],
    tools: ['Read', 'Write', 'Edit', 'Grep', 'Glob'],
  },
  {
    id: 'taaruu-ux-critic',
    role: { en: 'Adoption & UX Auditor', fr: 'Auditeur UX & Adoption' },
    description: {
      en: 'Reviews interfaces against Jakob’s Law, text-breathing density, raw emoji bans, and all 5 required UI states.',
      fr: 'Audite la loi de Jakob, la respiration visuelle, le bannissement des emojis et les 5 états d’interface.',
    },
    stacks: ['react', 'nextjs', 'expo'],
    tools: ['Read', 'Grep', 'Glob'],
  },
  {
    id: 'taaruu-reviewer',
    role: { en: 'Strict TypeScript & Auth Reviewer', fr: 'Relecteur TypeScript & Auth' },
    description: {
      en: 'Enforces zero any, immutability, HttpOnly cookie security, SecureStore compliance, and small focused files.',
      fr: 'Vérifie zéro any, l’immutabilité, la sécurité HttpOnly/SecureStore et la modularité des fichiers.',
    },
    stacks: ['react', 'nextjs', 'expo'],
    tools: ['Read', 'Grep', 'Glob'],
  },
  {
    id: 'taaruu-tester',
    role: { en: 'TDD & E2E Test Specialist', fr: 'Spécialiste TDD & Tests E2E' },
    description: {
      en: 'Authors Vitest, React Testing Library, MSW, Playwright, and Maestro suites covering loading/error/empty flows.',
      fr: 'Écrit les tests Vitest, Testing Library, MSW, Playwright et Maestro sur tous les états critiques.',
    },
    stacks: ['react', 'nextjs', 'expo'],
    tools: ['Read', 'Write', 'Edit', 'Bash', 'Grep', 'Glob'],
  },
  {
    id: 'taaruu-perf-a11y',
    role: { en: 'Core Web Vitals & A11y Engineer', fr: 'Ingénieur Perf & Accessibilité' },
    description: {
      en: 'Eliminates render waterfalls, enforces prefers-reduced-motion, audits WCAG contrast, and verifies FPS budgets.',
      fr: 'Supprime les waterfalls, vérifie prefers-reduced-motion, audite le contraste WCAG et les budgets FPS.',
    },
    stacks: ['react', 'nextjs', 'expo'],
    tools: ['Read', 'Bash', 'Grep', 'Glob'],
  },
];

export const TAARUU_PROFILES: readonly ProfileItem[] = [
  {
    id: 'frontend-all',
    name: 'Taaruu Full Frontend Suite',
    description: {
      en: 'Complete multi-stack bundle across React, Next.js App Router, and Expo / React Native.',
      fr: 'Pack complet multi-stacks couvrant React, Next.js App Router et Expo / React Native.',
    },
    skillsCount: 12,
    agentsCount: 6,
  },
  {
    id: 'frontend-nextjs',
    name: 'Taaruu Next.js Production',
    description: {
      en: 'App Router RSC, server-only DAL, Server Actions, HttpOnly auth, Tailwind & shadcn/ui.',
      fr: 'App Router RSC, DAL server-only, Server Actions, auth HttpOnly, Tailwind & shadcn/ui.',
    },
    skillsCount: 11,
    agentsCount: 6,
  },
  {
    id: 'frontend-react',
    name: 'Taaruu React + Vite',
    description: {
      en: 'Feature-Sliced React SPA architecture, TanStack Query, Zustand, Tailwind & Zod.',
      fr: 'Architecture SPA Feature-Sliced, TanStack Query, Zustand, Tailwind & Zod.',
    },
    skillsCount: 10,
    agentsCount: 6,
  },
  {
    id: 'frontend-expo',
    name: 'Taaruu Expo Offline-Native',
    description: {
      en: 'Expo Router, MMKV offline sync, Reanimated, NativeWind v4, and SecureStore tokens.',
      fr: 'Expo Router, sync offline MMKV, Reanimated, NativeWind v4 et tokens SecureStore.',
    },
    skillsCount: 10,
    agentsCount: 6,
  },
];

export const TAARUU_HOOKS: readonly HookItem[] = [
  {
    id: 'session-context.mjs',
    event: 'SessionStart',
    enforcement: 'CONTEXT',
    summary: {
      en: 'Auto-detects React, Next.js, or Expo stack and injects recommended Taaruu skills + diagnostics into agent context.',
      fr: 'Détecte automatiquement React, Next.js ou Expo et injecte les skills + diagnostics adaptés dès le démarrage.',
    },
  },
  {
    id: 'frontend-guard.mjs',
    event: 'PreToolUse',
    enforcement: 'DENY / ASK',
    summary: {
      en: 'Blocks hardcoded secrets and localStorage token storage (DENY), and flags any, transition-all, react-icons, or raw emojis (ASK).',
      fr: 'Bloque les secrets en dur et tokens en localStorage (DENY), et alerte sur any, transition-all, react-icons et emojis (ASK).',
    },
  },
  {
    id: 'pre-command-guard.mjs',
    event: 'PreToolUse',
    enforcement: 'SAFEGUARD',
    summary: {
      en: 'Guards destructive shell commands (rm -rf, force push) and reminds agents to stick to npm when package-lock exists.',
      fr: 'Protège contre les commandes destructrices (rm -rf, force push) et rappelle l’usage de npm.',
    },
  },
];

export const TAARUU_CLI_COMMANDS: readonly CliCommandItem[] = [
  {
    command: 'taaruu doctor [dir]',
    summary: { en: 'Audit codebase health on a 0-100 Grade A-F scorecard.', fr: 'Audite le projet avec une note sur 100 (Grade A-F).' },
    example: 'taaruu doctor . --json',
  },
  {
    command: 'taaruu detect [dir]',
    summary: { en: 'Detect framework, styling, libraries, and missing essentials.', fr: 'Détecte framework, styling, libs et prérequis manquants.' },
    example: 'taaruu detect .',
  },
  {
    command: 'taaruu init',
    summary: { en: 'Install Taaruu rules, skills, agents, and hooks into a project.', fr: 'Installe règles, skills, agents et hooks dans un projet.' },
    example: 'taaruu init --profile frontend-nextjs --target both --dest .',
  },
  {
    command: 'taaruu install-global',
    summary: { en: 'Install Taaruu globally for Antigravity and Claude Code.', fr: 'Installe Taaruu globalement pour Antigravity et Claude Code.' },
    example: 'taaruu install-global --target auto',
  },
  {
    command: 'taaruu scaffold base',
    summary: { en: 'Generate Result, env.ts, query-client, http-client, and safe-action.', fr: 'Génère Result, env.ts, query-client, http-client et safe-action.' },
    example: 'taaruu scaffold base --stack nextjs --dest .',
  },
  {
    command: 'taaruu scaffold ui',
    summary: { en: 'Generate TactileButton, SkeletonCard, MultiStepForm, SocialAuthButtons.', fr: 'Génère TactileButton, SkeletonCard, MultiStepForm, SocialAuthButtons.' },
    example: 'taaruu scaffold ui --stack nextjs --dest .',
  },
  {
    command: 'taaruu scaffold feature <name>',
    summary: { en: 'Create a complete Feature-Sliced slice with Zod, API, Query, View.', fr: 'Crée un module Feature-Sliced complet (Zod, API, Query, Vue).' },
    example: 'taaruu scaffold feature invoices --stack nextjs --dest .',
  },
  {
    command: 'taaruu scaffold domain <name>',
    summary: { en: 'Scaffold a new domain like backend or devops in Taaruu.', fr: 'Échafaude un nouveau domaine (ex. backend, devops) dans Taaruu.' },
    example: 'taaruu scaffold domain backend',
  },
];
