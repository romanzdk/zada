# PhysioCviky – cviky pro zdravá záda

[![Build and deploy](https://github.com/romanzdk/zada/actions/workflows/pages.yml/badge.svg)](https://github.com/romanzdk/zada/actions/workflows/pages.yml)

Mobilní webová aplikace se sestavami cviků proti bolesti krční a bederní páteře při sedavém zaměstnání.

**https://romanzdk.github.io/zada/**

| Sestava | Délka | Adresa |
|---|---|---|
| Kancelářská sestava | 5–10 min | [`/sestava/kancelar`](https://romanzdk.github.io/zada/sestava/kancelar/) |
| 5 minutovka | 5 min | [`/sestava/5min`](https://romanzdk.github.io/zada/sestava/5min/) |
| 15 minutovka | 15 min | [`/sestava/15min`](https://romanzdk.github.io/zada/sestava/15min/) |

Každá sestava má dvě varianty a u každého cviku stručný i podrobný popis a kreslenou animaci. Klepnutím se animace pozastaví na poloze, kterou popisuje popisek.

## Vývoj

Potřebujete Node.js 24 (24.15 nebo novější, viz `.nvmrc`).

```sh
npm ci
npm run dev        # http://localhost:5173/zada/
npm test
npm run lint
npm run build      # kontrola typů a build do dist/
npm run preview
```

## Struktura

| Cesta | Obsah |
|---|---|
| `src/data/exercises.ts` | všechny sestavy a texty cviků |
| `src/pages/` | stránky (přehled, sestava, 404) |
| `src/components/` | části stránek |
| `src/animations/` | kreslené animace cviků: `figure.ts` počítá postavu z úhlů kloubů, pózy jsou v `poses/` pod `id` cviku |
| `vite.config.ts` | build; pro každou sestavu vytvoří vlastní `index.html`, aby fungovaly přímé odkazy na GitHub Pages |

Postaveno na React, TypeScript, Vite a Tailwind CSS. Bez backendu, cookies a měření návštěvnosti.

## Nasazení

Push do `main` spustí [GitHub Actions](.github/workflows/pages.yml): lint, testy, build a nasazení na GitHub Pages (v nastavení repozitáře musí být zdroj Pages „GitHub Actions“).

## Upozornění

Cviky byly sestaveny za pomoci ChatGPT a Gemini. Aplikace nenahrazuje vyšetření ani radu lékaře. Při ostré bolesti, brnění nebo zhoršení potíží cvičení přerušte.

## Licence

[MIT](LICENSE)
