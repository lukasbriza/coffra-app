# CLAUDE.md — styles package (@lukasbriza/coffra-styles)

Themed `styled` helper, shared style mixins, prop utilities on top of MUI. Inherits root `CLAUDE.md`.

## Stack

- MUI v9 system/styled-engine + emotion, React 19. Built as library (`tsc --build` → `dist/`).
- Depends on `@lukasbriza/coffra-theme` (`workspace:*`). Theme must exist first.
- Tests: vitest (`pnpm test`, `test/*.spec.{ts,tsx}`, node environment).

## Surface (`src/index.ts`)

- `styled`: MUI `styled` pre-bound to `webTheme` (`src/styles.ts`, `'use client'`). `theme` in callback is `WebTheme`, so design values (`theme.palette.band.bg`, `theme.palette.chart.series1`, `theme.shape.lg`, `theme.size.ring`, `theme.borderWidth.line`) pass without cast (`test/styled.spec.tsx`).
- Mixins (`src/mixins/`, one function per kebab-case file, no `'use client'`):

  | Mixin                | Returns                                                                   |
  | -------------------- | ------------------------------------------------------------------------- |
  | `focusRing(theme)`   | `outline` + `outlineOffset`, same ring as theme's global `:focus-visible` |
  | `amountText()`       | `whiteSpace: 'nowrap'` + `fontVariantNumeric: 'tabular-nums'`             |
  | `compactDown(theme)` | `@media (max-width: 1024px)`, includes edge, use as style key             |
  | `narrowDown(theme)`  | `@media (max-width: 600px)`, includes edge, use as style key              |

- `shouldForwardProp`: helper for `styled`'s prop filtering (`src/utils.ts`).
- Re-exports `css` + common style types.

## Rules

- **Mixin exists only when ≥2 design components use it.** Style needed by one component stays in that component. Add next mixin together with second component that needs it.
- Mixins read values from theme they get, never bare value. Mixin with no design value (`amountText`) takes no theme.
- Design media queries include edge (`≤ 1024`, `≤ 600`). Use `compactDown` / `narrowDown`, not MUI `theme.breakpoints.down()`, which stops at `1023.95px`.
- `focusRing` must stay equal to global ring of `coffra-theme` (`MuiCssBaseline`). `test/mixins.spec.ts` checks it. Theme can't import mixin (`styles` depends on `theme`, not reverse).

## Don't touch

- Generated: `dist/`. Package scaffolded from `templates/package-styles`. Template keeps own generic helpers.
