# CLAUDE.md — styles package (@lukasbriza/coffra-styles)

CSS Modules at least two components of the design share. Inherits root `CLAUDE.md`.

## Stack

- Stylesheets only, no TypeScript surface. `build` copies `src/*.css` to `dist/` (`scripts/copy-css.mjs`); `dev` copies
  them again on a change.
- Depends on `@lukasbriza/coffra-theme` (`workspace:*`): the classes read its custom properties.
- Tests: vitest (`pnpm test`, `test/*.spec.ts`, node environment).

## Surface

| Module                  | Classes                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------ |
| `typography.module.css` | `caption`, `label`, `body`, `heading`, `figure`, `title`, `displayNarrow`, `display` |
| `utilities.module.css`  | `amount`: on one line, in tabular numerals                                           |
| `card.module.css`       | `card`, `head`, `heading`, `title`, `caption`: the light card below the band         |
| `series.module.css`     | `series`: the colour of a category from `data-color`; `key`: its colour key          |

A module of a component or an app takes a class with `composes`:

```css
.title {
  composes: title from '@lukasbriza/coffra-styles/typography.module.css';
  margin: 0;
}
```

## Rules

- **Besides the type scale, a shared class exists only when at least two components use it.** A style one component
  needs stays in its module.
- Every class sits in `@layer shared`, so the rules of the module that composes it win.
- `composes` works on a single class selector and not inside a media query; write the declarations there.
- A new stylesheet gets its own entry in `exports` of `package.json`.
- The rules for stylesheets are in the `CLAUDE.md` of `coffra-theme`; `test/stylesheets.spec.ts` checks them,
  `test/typography.spec.ts` checks the type scale against the tokens.
- The typography page of Storybook is in `stories/`.

## Don't touch

- Generated: `dist/`. Package scaffolded from `templates/package-styles`; the template keeps its own MUI helpers.
