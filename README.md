# Taaruu Web (`taaruu.abdallahdiouf.xyz`)

![Taaruu — AI Engineering & Design Craft Suite](./public/brand/taaruu-banner.jpg)

[![Self-Hosted CI](https://github.com/nosleepman1/taaruu-web/actions/workflows/ci.yml/badge.svg)](https://github.com/nosleepman1/taaruu-web/actions/workflows/ci.yml)
[![Doctor Score 100/100](https://img.shields.io/badge/taaruu_doctor-100%2F100_Grade_A-10B981.svg)](https://taaruu.abdallahdiouf.xyz/playground)
[![Live Platform](https://img.shields.io/badge/live-taaruu.abdallahdiouf.xyz-E5C07B.svg)](https://taaruu.abdallahdiouf.xyz)

**English** | [Français](./docs/README.fr.md) · [Core Plugin Repo (`nosleepman1/taaruu`)](https://github.com/nosleepman1/taaruu)

> Official showcase, bilingual **EN / FR** documentation hub, interactive **Craft Lab**, and zero-clone installer mirror for **[Taaruu](https://github.com/nosleepman1/taaruu)** — dogfooded with Taaruu itself (`100/100 Grade A` on `taaruu doctor .`).

---

## Live Production Endpoints

| Route | Purpose |
|---|---|
| `/` & `/fr` | Editorial landing page, 4-tab installer bar, live Doctor simulator, and Craft Lab |
| `/docs/[slug]` | 3-column static documentation hub (8 bilingual articles + TOC + pagination) |
| `/catalog` | Filterable Zod-typed catalog (12 skills, 6 agents, 4 profiles, 3 hooks, 8 CLI commands) |
| `/playground` | Interactive Taaruu Doctor audit & live scaffolded UI primitives |
| `/install.sh` | Zero-clone POSIX shell installer (`curl -fsSL https://taaruu.abdallahdiouf.xyz/install.sh \| sh`) |
| `/install.ps1` | Zero-clone Windows PowerShell installer (`irm https://taaruu.abdallahdiouf.xyz/install.ps1 \| iex`) |

---

## Architecture & Stack

- **Framework**: Next.js `16.5.3` App Router (`cacheComponents`, `partialPrefetching`, Turbopack) + React `19.3.1`
- **i18n**: Extensible `next-intl` routing (`en` default at `/`, `fr` at `/fr`) verified by automated EN/FR key parity CI
- **Type Safety & State**: Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`, `0 any`), Zod v4 schemas, Zustand UI store
- **Design Craft**: Tailwind CSS v4 semantic tokens (`#0A0A0C` Obsidian / `#F5F5F7` Ivory / `#E5C07B` Gold), `0ms` `Ctrl+K` command search, `lucide-react` icons, `motion`, `sonner`

```text
taaruu-web/
├── .github/workflows/ci.yml      # Self-Hosted 6-Gate CI workflow
├── messages/                     # Bilingual EN/FR translation dictionaries (124 keys)
├── scripts/                      # 6-gate CI runner + local git pre-push installer
└── src/
    ├── app/                      # Thin App Router routes + /install.sh & /install.ps1 handlers
    ├── features/                 # Feature-Sliced modules (landing, docs, catalog, command-search)
    ├── i18n/                     # next-intl routing, navigation & request config
    └── shared/                   # Scaffolded env.ts, http-client.ts, stores & tactile UI primitives
```

---

## Local Development & 6-Gate CI

```bash
npm install
npm run dev          # http://localhost:3000 (EN) & /fr (FR)
```

Before pushing, run the full 6-gate local CI (`taaruu doctor 100/100`, `next typegen`, `tsc --noEmit`, `eslint`, EN/FR i18n key parity, `next build`):

```bash
npm run ci
npm run ci:install-hook
```

---

## License

MIT — Companion web platform for [`nosleepman1/taaruu`](https://github.com/nosleepman1/taaruu).
