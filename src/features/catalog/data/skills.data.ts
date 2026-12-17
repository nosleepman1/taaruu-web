import type { SkillItem } from '../schemas/catalog.schema';

export const TAARUU_SKILLS: readonly SkillItem[] = [
  {
    id: 'core-feature-architecture',
    domain: 'core',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'Feature-Sliced Architecture', fr: 'Architecture Feature-Sliced' },
    summary: {
      en: 'Thin app routes, strict src/features/<name>/ public index.ts barrels, and clean src/shared/ boundaries.',
      fr: 'Routes minces, barrels publics src/features/<nom>/index.ts et frontières nettes dans src/shared/.',
    },
    rules: {
      en: ['No deep cross-feature imports', 'Concise files under 200 lines', 'Immutable state transitions'],
      fr: ['Aucun import profond inter-features', 'Fichiers concis sous 200 lignes', 'Transitions d’état immuables'],
    },
  },
  {
    id: 'core-typescript-zod',
    domain: 'core',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'Strict TypeScript & Zod', fr: 'TypeScript Strict & Zod' },
    summary: {
      en: 'Zero any, runtime Zod validation at every external boundary, and discriminated Result<T, AppError> unions.',
      fr: 'Zéro any, validation Zod à chaque frontière externe et unions discriminées Result<T, AppError>.',
    },
    rules: {
      en: ['strict + noUncheckedIndexedAccess', 'z.infer single source of truth', 'Validated env startup config'],
      fr: ['strict + noUncheckedIndexedAccess', 'z.infer comme source unique de vérité', 'Validation Zod des env au démarrage'],
    },
  },
  {
    id: 'fe-react-patterns',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'React 18/19 Pure Craft', fr: 'Patterns React 18/19 Purs' },
    summary: {
      en: 'Pure render logic, Suspense + ErrorBoundary wrappers, derived state without redundant useEffect sync.',
      fr: 'Rendu pur, Suspense + ErrorBoundary, état dérivé sans synchronisation useEffect redondante.',
    },
    rules: {
      en: ['Derive values during render', 'Targeted custom hooks', 'Keys & stable component boundaries'],
      fr: ['Dériver les valeurs pendant le rendu', 'Hooks personnalisés ciblés', 'Frontières et clés stables'],
    },
  },
  {
    id: 'fe-nextjs-production',
    domain: 'frontend',
    stacks: ['nextjs'],
    hasReference: true,
    title: { en: 'Next.js App Router Production', fr: 'Next.js App Router Production' },
    summary: {
      en: 'RSC by default, server-only Data Access Layer, session + RBAC verification in every Server Action.',
      fr: 'RSC par défaut, Data Access Layer server-only, vérification session + RBAC dans chaque Server Action.',
    },
    rules: {
      en: ['Push "use client" to leaves', 'Parallel fetches with Promise.all', 'Safe-action Zod wrappers'],
      fr: ['Repousser "use client" aux feuilles', 'Requêtes parallèles via Promise.all', 'Wrappers Server Actions avec Zod'],
    },
  },
  {
    id: 'fe-expo-offline-native',
    domain: 'frontend',
    stacks: ['expo'],
    hasReference: true,
    title: { en: 'Expo Offline-First Native', fr: 'Expo Offline-First Natif' },
    summary: {
      en: 'Expo Router, MMKV + NetInfo sync queues, FlashList virtualization, Reanimated 60/120fps, and SecureStore.',
      fr: 'Expo Router, file offline MMKV + NetInfo, FlashList, Reanimated 60/120fps et SecureStore.',
    },
    rules: {
      en: ['Tokens only in expo-secure-store', '60/120fps worklets on UI thread', 'NativeWind v4 + Reusables'],
      fr: ['Tokens uniquement dans expo-secure-store', 'Animations sur le thread UI', 'NativeWind v4 + Reusables'],
    },
  },
  {
    id: 'fe-tanstack-zustand-auth',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: true,
    title: { en: 'TanStack Query, Zustand & Auth', fr: 'TanStack Query, Zustand & Auth' },
    summary: {
      en: 'Typed Query Key Factories, atomic Zustand selectors, and single-flight /auth/refresh queue aligned with NestJS.',
      fr: 'Query Key Factories typées, sélecteurs atomiques Zustand et file single-flight /auth/refresh pour NestJS.',
    },
    rules: {
      en: ['HttpOnly; Secure; SameSite=Lax on web', 'Single-flight 401 refresh lock', 'Never persist secrets in localStorage'],
      fr: ['Cookies HttpOnly sur le web', 'Verrou single-flight sur 401', 'Jamais de tokens en localStorage'],
    },
  },
  {
    id: 'fe-tailwind-shadcn-base',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'Tailwind & shadcn/ui Variants', fr: 'Tailwind & Variantes shadcn/ui' },
    summary: {
      en: 'CVA typed variants, semantic design tokens, cn() class merging, and NativeWind parity across web and mobile.',
      fr: 'Variantes CVA typées, tokens sémantiques, fusion cn() et parité NativeWind entre web et mobile.',
    },
    rules: {
      en: ['Semantic CSS variables only', 'Zero inline style sprawl', 'Accessible Radix/Reusables primitives'],
      fr: ['Tokens sémantiques uniquement', 'Zéro duplication CVA', 'Primitives accessibles Radix/Reusables'],
    },
  },
  {
    id: 'fe-design-system',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: true,
    title: { en: 'Sector Design & Craft System', fr: 'Design System Sectoriel' },
    summary: {
      en: '60-30-10 color restraint, Jakob’s Law navigation, consistent alignment, zero raw emojis, single vector icon set.',
      fr: 'Discipline 60-30-10, loi de Jakob, alignement rigoureux, zéro emoji brut et un seul pack d’icônes vectorielles.',
    },
    rules: {
      en: ['Adopt, do not decode', '44pt/48dp mobile hit targets', 'tabular-nums & text-wrap: balance'],
      fr: ['Adopter sans décoder', 'Cibles tactiles 44pt/48dp', 'tabular-nums & text-wrap: balance'],
    },
  },
  {
    id: 'fe-motion-interactions',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'Emil Kowalski Motion & Tactile UI', fr: 'Motion Emil Kowalski & Tactilité' },
    summary: {
      en: 'Frequency-aware timing (Cmd+K at 0ms), GPU-only properties, active:scale-[0.97] feedback, and zero-CLS skeletons.',
      fr: 'Timings par fréquence (Cmd+K à 0ms), GPU uniquement, retour active:scale-[0.97] et skeletons zéro CLS.',
    },
    rules: {
      en: ['Ban transition-all completely', 'Never animate from scale(0)', 'Always render skeleton loaders'],
      fr: ['Bannir transition-all', 'Ne jamais partir de scale(0)', 'Toujours afficher des skeletons'],
    },
  },
  {
    id: 'fe-onboarding-forms-auth',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'Multi-Step Forms & Social Auth', fr: 'Formulaires Multi-Étapes & OAuth' },
    summary: {
      en: 'Automatic multi-step wizards past 4 (mobile) or 6 (desktop) fields, animated 2-4 step onboarding, Google + Apple OAuth.',
      fr: 'Passage multi-étapes au-delà de 4/6 champs, onboarding animé 2-4 étapes, boutons Google + Apple obligatoires.',
    },
    rules: {
      en: ['No long flat wall-of-fields forms', 'Preserve draft state between steps', 'Include Google + Apple OAuth'],
      fr: ['Aucun long formulaire monolithique', 'Conserver les brouillons par étape', 'Proposer Google + Apple OAuth'],
    },
  },
  {
    id: 'fe-testing-tdd',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: false,
    title: { en: 'Frontend TDD & E2E Gates', fr: 'TDD Frontend & Tests E2E' },
    summary: {
      en: 'Vitest + Testing Library unit/integration suites, MSW network mocks, Playwright web flows, and Maestro mobile flows.',
      fr: 'Suites Vitest + Testing Library, mocks MSW, parcours Playwright web et scénarios Maestro mobile.',
    },
    rules: {
      en: ['Write failing tests before code', 'Test all 5 UI states', 'No skipped assertions'],
      fr: ['Écrire le test avant le code', 'Tester les 5 états UI', 'Aucune assertion désactivée'],
    },
  },
  {
    id: 'fe-perf-security',
    domain: 'frontend',
    stacks: ['react', 'nextjs', 'expo'],
    hasReference: true,
    title: { en: 'Web Vitals, Security & i18n', fr: 'Web Vitals, Sécurité & i18n' },
    summary: {
      en: 'LCP/INP/CLS budgets, CSP & CSRF headers, NEXT_PUBLIC env hygiene, and pre-release EN/FR i18n verification.',
      fr: 'Budgets LCP/INP/CLS, en-têtes CSP & CSRF, hygiène NEXT_PUBLIC et checklist i18n avant mise en production.',
    },
    rules: {
      en: ['Zero secrets in public env prefixes', 'Image dimensions locked for 0 CLS', 'Strict bundle size discipline'],
      fr: ['Zéro secret dans NEXT_PUBLIC_*', 'Dimensions d’image fixées (0 CLS)', 'Maîtrise stricte du bundle'],
    },
  },
];
