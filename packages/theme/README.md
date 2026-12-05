# @lukasbriza/coffra-theme

The theme of the Coffra design: a light page with one dark band, the Urbanist type scale, radii, spacing and sizes.
Every value comes from `@lukasbriza/coffra-tokens`; `design/DESIGN.md` says what each role is for.

## Usage

```ts
// once, in the root of the app
import '@lukasbriza/coffra-theme/theme.css'
import '@lukasbriza/coffra-theme/base.css'
```

`theme.css` publishes the tokens as CSS custom properties. `base.css` sets the page: background, body text with tabular
numerals and the focus ring.

Style with CSS Modules and read the properties:

```css
.band {
  composes: body from '@lukasbriza/coffra-styles/typography.module.css';
  background: var(--color-band-bg);
  border-radius: var(--radius-lg);
  padding: var(--space-10);
}

@media (max-width: 1024px) {
  .band {
    padding: var(--space-4);
  }
}
```

## Fonts

The app loads Urbanist (400, 500, 600, 700) and sets the CSS variable `FONT_FAMILY_VARIABLE` (`--font-urbanist`) to
it, for example with `next/font`. Without the variable the font stack (`FONT_FAMILY`) asks for a font named Urbanist.

## Scripts

```sh
pnpm build   # dist/, theme.css included
pnpm test    # the stylesheets against the tokens
pnpm ts      # type check, tests and stories included
pnpm lint
```
