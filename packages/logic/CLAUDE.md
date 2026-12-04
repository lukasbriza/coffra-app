# CLAUDE.md — logic package (@lukasbriza/coffra-logic)

Framework-free business logic of the Coffra screens, shared by the web and the future mobile app (Expo). Inherits root
`CLAUDE.md`. There is no template or generator for it: the skeleton is copied by hand from `packages/tokens`.

## Stack

- **Pure TypeScript** built as a library (`tsc --build` → `dist/`, ESM). Tests: vitest (`pnpm test`,
  `test/**/*.spec.ts`, node environment, mirrors `src/`).
- `@lukasbriza/coffra-api` is a dependency only for types (`import type`). The one runtime dependency is `d3-shape`
  (`charts/`): it computes SVG paths and needs no DOM.
- `tsconfig.json` has `lib: ["ES2022"]` (no DOM) and `types: ["node"]` for the specs only. `tsconfig.build.json` has
  `types: []`, so `process`, `Buffer` and `node:*` in `src/` fail the build. TypeScript does **not** catch `Intl`
  (it is in `lib.es5`); only lint does.

## What belongs here

- Exact amounts (`bigint` ten-thousandths, never `number`), shares, ring slices, the choice of period and currency,
  the dashboard view-model, chart geometry.
- Input is the API response (types from `@lukasbriza/coffra-api`). Output is data without language and without
  format that survives `JSON.stringify`: markers (`kind: 'uncategorized'`, `kind: 'other'` with a count) instead of
  texts, shares as whole tenths of a percent (`509` = 50.9 %), amounts as four-decimal strings.

## What does not belong here

- Rendering, `react`, `react-dom`, `next`, `react-native`, DOM (`window`, `document`), `node:*`.
- Formatting (`Intl`, `toLocaleString`, `toLocaleDateString`, `toLocaleTimeString`): the apps format, and `Intl` on
  Hermes (React Native) is not verified.
- Texts (`Bez kategorie`, `Ostatní (n)`), URLs and navigation, the session, calls of the API.
- A runtime import of `@lukasbriza/coffra-api` (it would pull `openapi-fetch` in). Types only.

## Boundary — enforced, not agreed

- `eslint.config.mjs` (`src/**`): `@typescript-eslint/no-restricted-imports` (React, React DOM, Next, React Native,
  `node:*`, and `coffra-api` without `allowTypeImports`), `no-restricted-globals` (`window`, `document`, `Intl`),
  `no-restricted-properties` (`toLocale*String`). It does not catch `globalThis.Intl`.
- `test/boundary.spec.ts` lints snippets as if they were in `src/` and checks every rule still fires. Change a rule,
  change the spec.
- `@lukasbriza/coffra-components` forbids the opposite import (see its `CLAUDE.md`): components get props, not logic.

## Layout

- `src/<area>/` — kebab-case files, **one function per file**, all through the area's `index.ts` and the barrel
  `src/index.ts`. Consumers never deep-import.
  - `types.ts` — the area's types; `constants.ts` — plain `constants.ts`, never `<name>.constants.ts`.
  - Functions are arrow consts (`const name = () => {}`), documented with JSDoc (`@param`, `@returns`).
- `test/<area>/<function>.spec.ts` mirrors `src/`.
- Areas today:
  - `period/` — `PERIODS`, `DEFAULT_PERIOD`, `parsePeriod`.
  - `money/` — `parseAmount`, `formatAmount`, `addAmounts`, `compareAmounts`, `shareOf`, `signOf`.
  - `dashboard/` — `buildDashboardView` (the view-model, made of the rest), `pickCurrency`, `shareOfIncomeLeft`,
    `ringSlices`, `categoryShares`, `topCategory`. `rankCategories` and `toCategoryRef` are internal: they are not in the
    area's `index.ts`.
  - `charts/` — `ringGeometry`, `trendAxis`, `trendCurve`: SVG path strings from `d3-shape`, for `<path>` and
    `react-native-svg` alike. A ring is centred at `0 0`. The app clips the trend areas into gain and loss (see
    `TrendCurve`). Only here an amount becomes a `number`, for a coordinate.

## Amounts and shares

- Inside a function an amount is a `bigint`; what a `dashboard/` function returns is a four-decimal string.
- An amount the API would not write is a `RangeError`, never a silent zero.
- `shareOf` is the only place that rounds: half up, a negative share by its size. Each share is rounded on its own, so
  shares need not add up to `1000`. Work out geometry from `amount`, not from `share`.
- The ring and the share list both start from `rankCategories`. The row without a category ranks by its amount in the
  ring and is last in the list, where `slice` keeps its place in the ring (and so its colour).

## Types of the API

`coffra-api` exports `paths` only. Derive what you need from it, for example the period in `src/period/types.ts`.
`DashboardDto` is not exported: derive it from `paths['/api/dashboard']['get']['responses'][200]['content']['application/json']`.

## Don't touch

- Generated: `dist/`.
