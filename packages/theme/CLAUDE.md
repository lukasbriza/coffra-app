# CLAUDE.md — theme package (@lukasbriza/coffra-theme)

The theme of the Coffra design as plain CSS. Inherits monorepo conventions from the root `CLAUDE.md`.

## Stack

- CSS custom properties and one global stylesheet. No React, no component library, no CSS-in-JS.
- Depends on **`@lukasbriza/coffra-tokens`** (`workspace:*`), the framework-free design tokens.
- `build` is `tsc --build tsconfig.build.json` and `node scripts/write-css.mjs`, which writes `dist/theme.css` from the
  compiled sources and copies `base.css`. `dev` watches the sources, the stylesheets and the tokens.
- Tests: vitest (`pnpm test`, `test/*.spec.ts`, node environment).

## Surface

| Export                                | What it is                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------- |
| `@lukasbriza/coffra-theme/theme.css`  | every token as a custom property on `:root`, and the order of the layers            |
| `@lukasbriza/coffra-theme/base.css`   | global rules of a page: box sizing, body text with tabular numerals, the focus ring |
| `FONT_FAMILY`, `FONT_FAMILY_VARIABLE` | the font stack and the custom property an app sets to the Urbanist it loaded        |
| `buildThemeCss()`                     | the content of `theme.css`                                                          |
| `findStylesheetProblems(css)`         | what a stylesheet does against the rules below; the specs of the stylesheets use it |

An app imports `theme.css` and `base.css` once, in this order.

**The focus ring** is `accent.primary`, 2 px, offset 2 px. Inside an element with `data-surface="band"` (the band of
a screen, the band of a story) it is `band.text.primary`: the accent has 2.3 : 1 against the track of a segmented
control and 2.7 : 1 against a notice on the band, below the 3 : 1 a focus indicator needs. A new dark surface that holds
focusable controls carries the same attribute.

## The rule: values come from the tokens

No hex colour, size or font size is written in `src/` (`test/source.spec.ts` fails on a bare hex in the TypeScript,
`test/base-css.spec.ts` on one in `base.css`). A new design value goes into the tokens first, then `theme-css.ts`
publishes it. What each role means: `design/DESIGN.md`.

| Custom properties                            | Token                                                 |
| -------------------------------------------- | ----------------------------------------------------- |
| `--color-*`                                  | `color`                                               |
| `--space-<step>`                             | `spacing(step)` for the steps in `SPACING_STEPS` (px) |
| `--radius-*`, `--border-width-*`, `--size-*` | `radius`, `borderWidth`, `size` (px)                  |
| `--opacity-*`, `--duration-*`                | `opacity` (unitless, 0 to 1), `duration` (ms)         |
| `--font-size-*`, `--line-height-*`           | `fontSize`, `lineHeight` (in `rem`, px / 16)          |
| `--letter-spacing-*`, `--font-weight-*`      | `letterSpacing` (px), `fontWeight`                    |
| `--font-family-text`                         | `FONT_FAMILY`                                         |

A name is the token path in kebab case (`chart.series1` → `--color-chart-series-1`), the same as in
`design/screens/dashboard.html`. A new spacing step goes into `SPACING_STEPS`.

## Rules for every stylesheet of the design

- A colour is read from a custom property, never written as a hex.
- A media query cannot read a custom property. Write `(max-width: 1024px)` and `(max-width: 600px)`, the values of the
  `breakpoint` tokens, edge included. `findStylesheetProblems` rejects any other width. `print` and
  `(prefers-reduced-motion: reduce)` are the only other queries it accepts; a motion has to stop under the latter.
- `theme.css` declares `@layer base, shared;`. `base.css` sits in `base` and the shared classes of `coffra-styles` in
  `shared`, so a CSS module of a component, which has no layer, wins over both whatever the order of the files.
- A style without a layer from elsewhere (the docs pages of Storybook) wins over a shared class too. Content of the
  design on such a page goes inside `<Unstyled>`.

## Fonts

The app loads Urbanist (400, 500, 600, 700) and sets `--font-urbanist` (`FONT_FAMILY_VARIABLE`); without it the stack
asks for a font named Urbanist.

## Storybook

`stories/` holds the palette page and the overview of the custom properties. The typography page is in
`coffra-styles`, which owns the classes. The Storybook host is `apps/storybook`.

## Don't touch

- Generated: `dist/`. This package was scaffolded from `templates/package-theme`; the template keeps its own MUI theme.
