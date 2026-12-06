# CLAUDE.md — components package (@lukasbriza/coffra-components)

Presentational React components of the Coffra design. Inherits root `CLAUDE.md`. The design is in
`apps/coffra-web/design/components.md` (web) and `design/components.md` (shared vocabulary).

## Stack

- React 19 + CSS Modules, no component library and no CSS-in-JS. Built as a library: `tsc --build` → `dist/`, then
  `scripts/copy-css.mjs` puts the stylesheets beside the compiled files; `dev` watches both.
- `react` and `react-dom` are **peer dependencies** (one copy of React, the app's). They are also dev dependencies,
  because pnpm does not install peers here (`auto-install-peers=false`).
- Depends on `@lukasbriza/coffra-theme` and `@lukasbriza/coffra-styles` (`workspace:*`). Style with the custom
  properties of the theme (`var(--color-band-bg)`, `var(--radius-lg)`, `var(--size-tile)`) and take shared classes with
  `composes`. The rules for stylesheets are in the `CLAUDE.md` of `coffra-theme`; `src/css.spec.ts` checks them.
- Tests: vitest + Testing Library + `@testing-library/jest-dom` (`pnpm test`, `src/**/*.spec.{ts,tsx}`, `jsdom`).
  `@testing-library/jest-dom` stays on 6.x: 8.x needs vitest 5, the repo has vitest 4.
- Stories in `stories/` are picked up by the Storybook host app.

## Components are presentational

- They get **final texts and geometry in props**: formatted amounts with sign and currency, labels, SVG `d` strings,
  colour indexes. They compute nothing.
- No `Intl` / `toLocale*String`, no dictionary, no `next/*`, no API client (`@lukasbriza/coffra-api`), no
  `@lukasbriza/coffra-logic`. The app builds the props from the view-model and its formats.
- Links are rendered by the app through a `renderLink` prop, so the library does not know the Next `Link`.
- ESLint enforces the boundary in `src/` and rejects `@mui/*` and `@emotion/*` (`no-restricted-imports`,
  `no-restricted-globals`, `no-restricted-properties`); `src/boundary.spec.ts` checks the rules still fire.

## Layout

- `src/<component>/` — kebab-case files:
  - `<component>.tsx` — the component, an arrow const with a named export;
  - `<component>.module.css` — its styles. A variant is a `data-` attribute (`data-tone`, `data-surface`, `data-shape`,
    `data-grow`), not a composed class name. Never override a class of a shared or another module; wrap the element;
  - `<component>.types.ts` — props and value types, JSDoc `@property` per prop;
  - `index.ts` — exports the component and `export type *` of its types.
- `src/index.ts` — the barrel, the public API. Consumers never deep-import.
- `'use client'` only on a component with interaction (`SegmentedControl`, the layer of month buttons inside
  `MonthTrend`). The others render on the server; keep it that way. `Navigation` takes a function (`renderLink`), so a
  Next app renders it from a client component.
- A spec sits next to the file it tests (`src/<component>/<component>.spec.tsx`); there is no `test/` folder.
  `vitest.setup.ts` registers jest-dom and the cleanup. `tsconfig.build.json` keeps specs out of `dist/`.
- `stories/<component>/` — `<component>.stories.tsx` (`.stories.ts` without JSX) with `satisfies Meta<typeof X>` and fixture data from the design
  brief (`apps/coffra-web/design/brief.md`), plus `<component>.mdx` docs. `title` has no prefix (`'Amount'`), the
  host adds `Components/`. A story on the dark band sets `parameters: { surface: 'band' }` instead of its own
  decorator (see `apps/storybook/CLAUDE.md`).

## Components

| Component          | Design entry      | Props                                                                                                                                     |
| ------------------ | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Amount`           | Amount            | `children` (formatted text), `tone` (`plain` / `positive` / `negative`), `surface` (`light` / `band`), `unit` (headline)                  |
| `Icon`             | Icon tile         | `name` (paths in `src/icon/constants.ts`)                                                                                                 |
| `IconTile`         | Icon tile         | `children` (one `Icon`), `shape` (`square` / `round`), `tone` (`sunken` / `band` / `accent` / `none`)                                     |
| `PrimaryAction`    | Primary action    | `children` (the verb); a disabled link without `href` until there is a transactions screen                                                |
| `Navigation`       | Navigation        | `label`, `groupLabel`, `items`, `actionLabel`, `email`, `renderLink`, `children` (the screen)                                             |
| `SegmentedControl` | Segmented control | `label`, `options`, `value`, `onChange`, `grow` (rest of the row on a narrow screen); on the dark band                                    |
| `Verdict`          | Verdict           | `text`, `amount` (`value`, `unit`, `tone`), `caption`, `children` (the sum); on the dark band                                             |
| `Sum`              | Sum               | `income`, `expense`, `investable` (`name`, `caption`, `value`; `null` share prints `—`); on the band                                      |
| `RingCard`         | Ring chart        | `title`, `caption`, `total`, `chart` (`label`, `centre`, `slices`; `null` empty side), `emptyText`; on the band                           |
| `MonthTrend`       | Month trend       | `title`, `caption`, `names`, `chart` (`label`, `axis`, `income`, `expense`, `months`), `note`; a light card                               |
| `ShareList`        | Share list        | `title`, `caption`, `rows` (`color`, `uncategorized`, `name`, `amount`, `fill`, `shares`), `emptyText`; a light card                      |
| `Notice`           | Notice            | `icon`, `title`, `role` (`status` / `alert`), `children` (text), `action` (`NoticeButton` or `NoticeLink` with `renderLink`); on the band |

**Skeletons** (`src/skeleton/`) are the real components drawn with placeholder text: `VerdictSkeleton` (with its sum), `RingCardSkeleton`, `MonthTrendSkeleton`, `ShareListSkeleton` (`rows`) and `SegmentedControlSkeleton`. `Skeleton` wraps one of them (`display: contents`, `aria-hidden`, `inert`) and its stylesheet makes every line of text a pulsing shape by structure, never by a class of the component, so the sizes are the real ones. A new component needs no skeleton code, only a placeholder-text drawing; check its heights against the real one in a browser. The app lays the skeletons out with the same wrappers as the real components.

`Navigation` renders the sidebar, the top bar, its `children` and the tab bar as siblings. The page grid is the app's;
the parts place themselves by the grid areas `nav`, `top` and `tabs`. The sidebar is `position: sticky` and as high as
the window (`align-self: start`), so it stays put while the screen scrolls; it needs a grid parent that is taller than
the window. `renderLink` is a function, so a Next app passes
it from a client component.

`RingCard` takes the paths of its slices drawn to `RING_SIZE` with the centre at `0 0`; `SERIES_COLORS` are the colours
of the ranked slices. The app reads both from here. `MonthTrend` takes its paths drawn to `TREND_SIZE`. `ShareList`
takes its rows in the order to show them, with the same colours as the ring and the width of each bar as `fill`.

## Don't touch

- Generated: `dist/`. Package scaffolded from `templates/package-components`; the template keeps its generic MUI example.
