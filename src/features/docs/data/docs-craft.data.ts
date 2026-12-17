import type { DocArticle } from '../schemas/doc.schema';

export const DOCS_CRAFT_PART_1: readonly DocArticle[] = [
  {
    slug: 'agents-hooks',
    group: 'guides',
    title: { en: 'Agents & Live Hooks', fr: 'Agents & Hooks Actifs' },
    description: {
      en: 'Six specialized personas paired with bilingual Antigravity and Claude Code lifecycle hooks that block anti-patterns before write.',
      fr: 'Six personas spécialisés associés à des hooks bilingues Antigravity et Claude Code qui bloquent les anti-patterns avant écriture.',
    },
    sections: [
      {
        id: 'specialist-agents',
        title: { en: 'Six specialized agents', fr: 'Six agents spécialisés' },
        blocks: [
          {
            type: 'list',
            items: {
              en: [
                'taaruu-architect: Feature-Sliced module boundaries, Zod envelopes, RSC/DAL contracts.',
                'taaruu-designer: 60-30-10 Khroma/OKLCH palettes, single CTA accent, tactile motion, multi-step flows.',
                'taaruu-ux-critic: Jakob’s Law ergonomics, whitespace density, and 5 UI state verification.',
                'taaruu-reviewer: Strict TypeScript (0 any), immutability, HttpOnly/SecureStore security.',
                'taaruu-tester: Vitest, Testing Library, MSW, Playwright, and Maestro coverage.',
                'taaruu-perf-a11y: Core Web Vitals, mobile FPS budgets, WCAG contrast, and reduced motion.',
              ],
              fr: [
                'taaruu-architect : découpage Feature-Sliced, contrats Zod et frontières RSC/DAL.',
                'taaruu-designer : palettes 60-30-10, accent CTA unique, motion tactile et multi-step.',
                'taaruu-ux-critic : loi de Jakob, respiration des pages et validation des 5 états UI.',
                'taaruu-reviewer : TypeScript strict (0 any), immuabilité et sécurité HttpOnly/SecureStore.',
                'taaruu-tester : couverture Vitest, Testing Library, MSW, Playwright et Maestro.',
                'taaruu-perf-a11y : Core Web Vitals, FPS mobile, contraste WCAG et reduced motion.',
              ],
            },
          },
        ],
      },
      {
        id: 'live-hooks',
        title: { en: 'PreToolUse enforcement matrix', fr: 'Matrice de contrôle PreToolUse' },
        blocks: [
          {
            type: 'table',
            headers: {
              en: ['Signal', 'Action', 'Reason'],
              fr: ['Signal détecté', 'Décision', 'Raison'],
            },
            rows: {
              en: [
                ['Private key or sk_live/AKIA secret', 'DENY', 'Prevents secret leaks at write time'],
                ['localStorage / sessionStorage auth token', 'DENY', 'Requires HttpOnly cookie or expo-secure-store'],
                ['TypeScript untyped any casts', 'ASK', 'Violates strict Zod + TypeScript contract'],
                ['transition-all in TSX or CSS', 'ASK', 'Breaks GPU-only motion performance rules'],
                ['Raw UI emoji in JSX or react-icons import', 'ASK', 'Enforces unified Lucide / Phosphor icon set'],
              ],
              fr: [
                ['Clé privée ou secret sk_live/AKIA', 'DENY', 'Empêche toute fuite de secret à l’écriture'],
                ['Token auth en localStorage / sessionStorage', 'DENY', 'Impose cookies HttpOnly ou expo-secure-store'],
                ['Casts TypeScript any non typés', 'ASK', 'Viole les contrats Zod + TypeScript strict'],
                ['transition-all en TSX ou CSS', 'ASK', 'Dégrade les performances d’animation GPU'],
                ['Emoji brut en JSX ou import react-icons', 'ASK', 'Impose un pack d’icônes unifié Lucide/Phosphor'],
              ],
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'design-system',
    group: 'architecture',
    title: { en: 'Design Craft & UX Laws', fr: 'Design Craft & Lois UX' },
    description: {
      en: 'Codified UI engineering rules: Adopt-don’t-decode clarity, 60-30-10 focal restraint, Jakob’s Law, Emil Kowalski motion, and multi-step thresholds.',
      fr: 'Règles UI codifiées : clarté sans décodage, règle 60-30-10, loi de Jakob, motion Emil Kowalski et formulaires multi-étapes.',
    },
    sections: [
      {
        id: 'visual-discipline',
        title: { en: '60-30-10 & Single Focal Accent', fr: 'Discipline 60-30-10 & Accent Unique' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'High-adoption products reserve 60% for calm obsidian/canvas surfaces, 30% for crisp structural cards and hairline borders, and 10% for one high-conviction CTA accent. Never use flat #000000 backgrounds in dark mode (#0A0A0C -> #121216 preserves depth).',
              fr: 'Les produits à forte adoption réservent 60% au fond calme, 30% aux surfaces structurantes à bordures fines et 10% à un seul accent CTA décisif. En mode sombre, #0A0A0C -> #121216 remplace le noir pur.',
            },
          },
          {
            type: 'list',
            items: {
              en: [
                'Zero raw emojis in product UI; standardize exclusively on lucide-react or @phosphor-icons/react.',
                'Unbreakable typography: tabular-nums on numeric figures and text-wrap: balance on titles.',
                'Render dimension-matched Skeleton loaders on every async boundary to keep CLS at 0.',
              ],
              fr: [
                'Zéro emoji brut dans l’interface ; un seul jeu vectoriel (lucide-react ou @phosphor-icons/react).',
                'Typographie fiable : tabular-nums sur les chiffres et text-wrap: balance sur les titres.',
                'Toujours afficher des skeletons dimensionnés sur chaque chargement (CLS = 0).',
              ],
            },
          },
        ],
      },
      {
        id: 'motion-and-forms',
        title: { en: 'Emil Kowalski Motion & Multi-Step Forms', fr: 'Motion Tactile & Multi-Étapes' },
        blocks: [
          {
            type: 'paragraph',
            text: {
              en: 'High-frequency tools like Cmd+K open in 0ms. Tactile buttons respond on press with active:scale-[0.97], exits animate faster than enters, and any form exceeding 4 mobile fields or 6 desktop fields switches automatically to MultiStepForm.',
              fr: 'Les outils fréquents comme Cmd+K s’ouvrent en 0ms. Chaque bouton répond immédiatement via active:scale-[0.97], et tout formulaire dépassant 4 champs (mobile) ou 6 (desktop) passe en MultiStepForm.',
            },
          },
        ],
      },
    ],
  },
];
