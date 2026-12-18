# Taaruu Web (`taaruu.abdallahdiouf.xyz`)

![Taaruu — Suite d'Ingénierie & Design Craft IA](../public/brand/taaruu-banner.jpg)

[![CI Self-Hosted](https://github.com/nosleepman1/taaruu-web/actions/workflows/ci.yml/badge.svg)](https://github.com/nosleepman1/taaruu-web/actions/workflows/ci.yml)
[![Score Doctor 100/100](https://img.shields.io/badge/taaruu_doctor-100%2F100_Grade_A-10B981.svg)](https://taaruu.abdallahdiouf.xyz/fr/playground)
[![Plateforme Live](https://img.shields.io/badge/live-taaruu.abdallahdiouf.xyz-E5C07B.svg)](https://taaruu.abdallahdiouf.xyz/fr)

[English](../README.md) | **Français** · [Dépôt Principal (`nosleepman1/taaruu`)](https://github.com/nosleepman1/taaruu)

> Vitrine officielle, hub de documentation bilingue **EN / FR**, **Craft Lab** interactif et miroir d'installation sans clonage pour **[Taaruu](https://github.com/nosleepman1/taaruu)** — auto-validé avec Taaruu lui-même (`100/100 Grade A` sur `taaruu doctor .`).

---

## Endpoints en Production

| Route | Rôle |
|---|---|
| `/` & `/fr` | Landing page éditoriale, barre d'installation 4 onglets, simulateur Doctor & Craft Lab |
| `/docs/[slug]` | Documentation 3 colonnes (8 guides bilingues + sommaire + pagination) |
| `/catalog` | Catalogue filtrable typé Zod (12 skills, 6 agents, 4 profils, 3 hooks, 8 commandes CLI) |
| `/playground` | Simulateur `taaruu doctor` + primitives UI interactives |
| `/install.sh` | Installeur POSIX (`curl -fsSL https://taaruu.abdallahdiouf.xyz/install.sh \| sh`) |
| `/install.ps1` | Installeur Windows PowerShell (`irm https://taaruu.abdallahdiouf.xyz/install.ps1 \| iex`) |

---

## Développement Local & CI à 6 Portes

```bash
npm install
npm run dev          # http://localhost:3000 (EN) & /fr (FR)
```

Exécuter les 6 portes CI (`taaruu doctor 100/100`, `next typegen`, `tsc --noEmit`, `eslint`, parité i18n EN/FR, `next build`) :

```bash
npm run ci
npm run ci:install-hook
```

---

## Licence

MIT — Plateforme web officielle de [`nosleepman1/taaruu`](https://github.com/nosleepman1/taaruu).
