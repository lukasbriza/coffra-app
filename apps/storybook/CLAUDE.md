# CLAUDE.md — Storybook app (@lukasbriza/coffra-storybook)

Storybook host for the packages of the Coffra design. Inherits root `CLAUDE.md`.

## Stack

- Storybook 10 + React + Vite (`@storybook/react-vite`). Config in `config/` (`--config-dir config`).
- Built static (`storybook build`) → `storybook-static`, served via `serve`.
- `pnpm --filter @lukasbriza/coffra-storybook dev` runs on port 6006. The packages must be built first
  (`pnpm turbo run build --filter "@lukasbriza/coffra-storybook^..."`): stories import sources, but the sources import
  the other packages from their `dist/`.

## How to add a story

- Story files live in the package, not here: `packages/<package>/stories/**` (`*.stories.tsx`, `*.mdx`).
- `config/main.ts` lists the packages (`components`, `styles`, `theme`) and prefixes every title with the folder name.
  Write `title: 'Amount'`, not `title: 'Components/Amount'`.
- A new package with stories goes into `packages` in `config/main.ts` and into the dependencies of this app, so turbo
  builds it first.

## Preview (`config/preview.ts`)

Every story gets `theme.css` and `base.css` of `@lukasbriza/coffra-theme`.

| Setting     | Value                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------ |
| Viewports   | `390` × 844, `768` × 1024, `1100` × 800, `1440` × 900 (`config/constants.ts`)                    |
| Backgrounds | `bg.page` (default), `band.bg`                                                                   |
| Dark band   | `parameters: { surface: 'band' }` wraps the story in a block on `band.bg` (`band-decorator.tsx`) |
| Font        | Urbanist 400 / 500 / 600 / 700 from `@fontsource/urbanist`; the web loads it with `next/font`    |

**Accessibility panel:** `@storybook/addon-a11y` (axe) runs in the panel of every story. It reports in the UI only, it
fails nothing in a build; the check of the whole suite is a script outside the repo (W24 report).

Colours and spacing come from the custom properties of the theme, never a bare value. A story styles its own frame with a
CSS module. Content of the design placed straight into an MDX page goes inside `<Unstyled>`, or the styles of the docs
page win over the shared classes.

## Don't touch

- Generated: `storybook-static/`. Scaffolded from `templates/app-storybook`; edit shared conventions there.
