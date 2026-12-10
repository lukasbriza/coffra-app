# CLAUDE.md — coffra-web (Next.js app)

Per-app context. Inherits monorepo conventions from the root `CLAUDE.md`; this file
covers only what is specific to the web of Coffra. How to run it is in `README.md`.

## Stack

- Next.js 16, **App Router** (Turbopack default), React 19, TypeScript.
- i18n: `next-international` (`src/i18n`), locale segment `src/app/[locale]`.
- Styling: CSS Modules over the custom properties of `@lukasbriza/coffra-theme`; shared classes from
  `@lukasbriza/coffra-styles`, components from `@lukasbriza/coffra-components`. No MUI and no CSS-in-JS.
- Forms: `react-hook-form` + `yup` (`@hookform/resolvers`).
- API: **`@lukasbriza/coffra-api`** (the contract of `apps/coffra-be`), bound once on the server in
  `src/lib/api` (`getApi()`). The browser never calls the API.
- Logic: **`@lukasbriza/coffra-logic`** (`packages/logic`, shared with the mobile app) holds amounts, shares, ring
  slices, period and currency choice, the view-model and chart geometry. It has no React, DOM, `Intl` or texts: the app
  formats and translates (see its `CLAUDE.md`). Never put that arithmetic in `src/` here.
- Data/state: server components fetch the data and pass it down as props. **TanStack Query**
  (`src/lib/query`) is wired but unused for now; whether it stays is decided with the login.
  **Zustand** (SSR-safe provider, `src/stores`) for shared client UI state.
- Env: server-only vars (`API_BASE_URL`) validated in `src/lib/env` and at server start
  (`src/instrumentation.ts`); public `NEXT_PUBLIC_*` vars read via `process.env` (inlined at build time).
- Tests: vitest (`pnpm test`). A spec sits next to the file it tests (`page.tsx` → `page.spec.ts`); there is no `test/`
  folder. Test data and stand-ins are in `src/mocks` (`*.fixture.ts`, imported only by specs and by each other, through
  `@/mocks/…`). Node environment; a component spec opts into jsdom
  with `// @vitest-environment jsdom`. `server-only` is replaced by its own empty module (`vitest.config.mjs`). `pnpm ts` is
  `tsc --noEmit`.
- Dev: this app runs on port **3001**; `coffra-be` runs locally on 3000 and the web calls it. `pnpm dev:local`
  (`scripts/dev-local.mjs`) starts the dev services, the API and the web and writes a token of the dev user to
  `.env.development.local`; `--seed` also loads the demo data of the API.

## Project structure — where things go

`src/app/` is **only a routing map**: every route file is a thin re-export of the real
implementation in a module. No logic lives in `app/`.

| Path                     | Holds                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/[locale]/**`    | route files (`page.ts`, `layout.ts`, `loading.ts`, `error.ts`, `not-found.ts`) — **re-export only**                                                                                                                                                                                                                                                                                               |
| `src/modules/<feature>/` | the feature's real code: `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `components/`, `hooks/`, `utils/`, `constants.ts`, `types.ts`, `index.ts`; today only `dashboard`                                                                                                                                                                                                               |
| `src/components/`        | components shared across features (add when the first shared one appears)                                                                                                                                                                                                                                                                                                                         |
| `src/hooks/`             | hooks shared across features                                                                                                                                                                                                                                                                                                                                                                      |
| `src/layout/`            | root/web layouts and `fonts.ts` (Urbanist); the root layout imports the global stylesheets of the theme, the web layout wraps the app in `QueryProvider` + `UiStoreProvider`. `app-frame/` (server: loads the user, renders the navigation; used by `(web)/layout.ts`), `page-frame/` (the page grid, `PageBand`, `PageContent`; safe to import from a client component)                          |
| `src/lib/`               | `api/` (every call of the API, one function per endpoint, `server-only`; `getApi()` binds `@lukasbriza/coffra-api` to `API_BASE_URL` and adds the Bearer header), `env/` (server env, validated), `format/` (`Intl` formats of amounts, shares, dates and months; the locale is their first argument), `session/` (session seam: `getAccessToken()`), `query/` (TanStack Query client + provider) |
| `src/instrumentation.ts` | `register()`: validates the server env when the server starts                                                                                                                                                                                                                                                                                                                                     |
| `src/mocks/`             | fixtures of the specs, one `<name>.fixture.ts` per subject, no barrel; production code never imports them                                                                                                                                                                                                                                                                                         |
| `src/stores/`            | Zustand stores (SSR-safe factory + provider + selector hook)                                                                                                                                                                                                                                                                                                                                      |
| `src/i18n/`              | `next-international` config, `client`, `server`, `locales/`                                                                                                                                                                                                                                                                                                                                       |
| `src/shared/`            | shared types; `utils/` holds helpers shared across features, one function per file, through the barrel; `context/<name>/` holds every React context: `<name>-context.tsx` (`createContext` and the `<Name>Context` component that provides the value, in one file; the raw object is `<Name>ValueContext`), `use-<name>-context.ts` (`use<Name>Context`), `<name>-context.types.ts`, `index.ts`   |

Rules:

- A route file re-exports from its module: `app/[locale]/(web)/page.ts` →
  `@/modules/dashboard/page`, `error.ts` → `@/modules/dashboard/error`, etc.
- Feature-local components/hooks live in `modules/<feature>/components` and `/hooks`. Promote to
  `src/components` / `src/hooks` only when a **second** feature needs them.
- A module's `index.ts` is its public API for _other modules_; route files import route entries
  (`page`/`error`/`not-found`) directly, not through the barrel.
- Route groups like `(web)` group routes and their boundary UI without affecting the URL.
- **Route segment config** (`dynamic`, `revalidate`, `fetchCache`, `runtime`, …) is the one thing
  that must be a **literal export in the route file** — Next 16 / Turbopack can't parse it through
  a re-export. Everything else (`default`, `generateMetadata`, `generateStaticParams`) re-exports.
- The `error` route file must carry `'use client'` (it is a client error boundary) even though it
  only re-exports — Next requires the route file itself to be a Client Component.
- Path alias `@/*` → `src/*` (see `tsconfig.json`).
- **Async request APIs (Next 15+/16):** `params`, `searchParams`, `cookies()`, `headers()` are
  Promises — always `await` them. The shared `WebPageProps`/`AsyncWebLayout` types encode this.

## i18n

- Locales and default in `src/i18n/config.ts` (`cs`, `en`; default `en`,
  `prefixDefault: true`). Locale routing runs in `src/proxy.ts` (Next 16's `proxy` convention,
  formerly `middleware`; nodejs runtime, no edge).
- Add a locale: extend `Locale` + `i18nConfig.locales` and add `src/i18n/locales/<x>.ts`.
- `cs.ts` is the source of the keys: every other dictionary ends with `as const satisfies Dictionary<typeof cs>`
  (`locales/types.ts`), so `pnpm ts` fails on a missing or extra key. `locales.spec.ts` checks that a text takes the
  same `{parameters}` in every language.
- Format amounts, shares and dates with `@/lib/format`, never with `Intl` in a module. `en` formats as `en-GB`. An
  amount goes to `Intl` as the decimal string of the API, never through a `number`.
- The markers of the view model (`kind: 'uncategorized'`, `kind: 'other'`) get their words in the module
  (`toCategoryName` of the dashboard).

## Styling (CSS Modules)

- `root-layout.tsx` imports `@lukasbriza/coffra-theme/theme.css` and `base.css`, once for the whole app.
- A style of the web is a `<component>.module.css` beside the component. Read the custom properties of the theme
  (`var(--color-band-bg)`), never a bare hex colour or a design `px` value. Take shared classes with
  `composes: … from '@lukasbriza/coffra-styles/typography.module.css'`. The rules for stylesheets are in the `CLAUDE.md`
  of `coffra-theme`; `src/css.spec.ts` checks them.
- Styles need no `'use client'`. A component is a client component only for its behaviour.
- Never override a class of a package; a difference in layout goes on a wrapping element.
- vitest does not evaluate the stylesheets, so a spec cannot test what a media query hides. Check that in a browser.
- **Font:** Urbanist through `next/font/google` in `src/layout/fonts.ts`; its variable sits on
  `<html>`. The literal `--font-urbanist` there has to equal `FONT_FAMILY_VARIABLE` of the theme
  (`next/font` accepts only literals). `next build` downloads the font, so it needs the network.
- When consuming a monorepo package with TypeScript, add it to `next.config.mjs` → `transpilePackages`
  (`coffra-components`, `coffra-logic`, `coffra-theme`, `coffra-tokens`). `coffra-styles` holds only stylesheets.
- The packages are consumed from their `dist/`: build them before `dev` and `test` (see `README.md`).
- A component the design reuses goes to `coffra-components` with a story (`packages/components/stories/`), shown by
  `apps/storybook`. A component only this app needs stays in `modules/<feature>/components`.
- **Page frame:** a screen returns one `PageMain` (`@/layout/page-frame`), the `main` landmark, that holds a `PageBand`
  and a `PageContent` (plain `div`s) as siblings, so the title and the verdict are inside the landmark. `PageMain` and
  the parts of `Navigation` place themselves in the grid by the areas `nav`, `top`, `main` and `tabs`. `StateScreen`,
  error and not-found pages use `PageMain` too. `PageBand` carries `data-surface="band"`, which gives the focus ring on
  the dark band its own colour (see `coffra-theme`). `PageMain` has the id `MAIN_ID`: the skip link of `app-frame`, the
  first stop of Tab, moves the focus there. Keep `page-frame` and `app-frame` apart: a barrel with both would
  pull `server-only` into the client error boundary.

## API client

- The typed client comes from **`@lukasbriza/coffra-api`** (schema lives there, see
  `packages/api/CLAUDE.md`), not from the template's API package (Cat Facts schema).
- **Every call of the API lives in `src/lib/api`**, one function per endpoint (`loadDashboard`). Pages and layouts import
  that function from `@/lib/api`; only the functions there use `getApi().fetchClient`, so the barrel does not export it.
- **Server only.** The files in `src/lib/api` start with `import 'server-only'`; importing them from a client
  component fails the build. Call them in a server component and pass the result down as props.
  The browser has neither `API_BASE_URL` nor a token, and `coffra-be` needs no CORS origin for the web.
- A layout must not throw on a failed call (the `error.tsx` of its segment does not catch it): `loadCurrentUser` returns
  `undefined` instead.
- **The session is `src/lib/session`.** `getAccessToken(): Promise<string | undefined>` is the one place that knows the
  token; `getApi()` calls it in an `onRequest` middleware on every request (no token: no header, the API answers 401).
  Today it is the development implementation (`COFFRA_DEV_ACCESS_TOKEN`); a real sign-in replaces `get-access-token.ts`
  and nothing else. Never read the token anywhere else.
- **The dashboard** (`src/modules/dashboard`) reads `?period=` on the server and renders for every currency a panel of
  the band and one of the content below it (the month trend and the list of income categories, beside them the list of
  expense categories). A `SelectedCurrency` (client) in each shows the panel of `?currency=`.
  `CurrencySwitch` changes it with `window.history.replaceState`, not with the router: a navigation runs the page and
  calls the API again. Such a rewrite during a pending navigation cancels it (seen in a browser), so the switch ignores
  clicks while `isPending`. `PeriodSwitch` navigates through `PeriodNavigationContext` (`router.replace` in a
  transition); its `isPending` marks the band and the content `aria-busy`. The switch takes the selected period from the
  server, never from `useSearchParams`: on a repeated `?period=` the client would read another one than the server.
  Format and translate on the server, so Node and the browser cannot print different text.
- **States without figures** are the `StateScreen` (client: the real header and a notice or a skeleton). Without
  `content` the band takes the whole screen (`fill` of `PageBand`) and the notice stands in the middle of the room under
  the header; the skeleton has `content` and is laid out as the screen with data. The states are: an empty window
  and a lapsed session (401, `ApiError` of `loadAnswer`) from `page.tsx`, a failed load from `error.tsx` (never shows the
  error, retries with `router.refresh()` and `reset()`), the first load from `loading.tsx` (skeletons of
  `coffra-components`). A period the API refuses (400) goes back to `?period=6m` once. A change of the period keeps the old
  data and dims them (`stale` of `PageBand` and `PageContent`).
- `getApi()` creates the client on first use, so `next build` (which imports page modules) reads no
  env and builds without `API_BASE_URL`.
- **Deviation from the `coding-conventions` skill** (`references/nextjs.md`) and the template: no
  `NEXT_PUBLIC_API_BASE_URL` / `next-runtime-env`, no RSC prefetch + `HydrationBoundary` with client
  `$api` hooks. A client `useQuery` would call the API from the browser after hydration, which has no
  token. Do not reintroduce them here.

## Env

- Copy `.env.example` → `.env.local` and fill values. `.env.local` is gitignored and
  must never be committed.
- `API_BASE_URL` (required by `next dev` / `next start`): origin of the coffra API without a path
  (`http://localhost:3000`). Server only, never `NEXT_PUBLIC_`. Invalid or missing: the server logs
  the reason at start and answers 500. Declared as `passThroughEnv` of `dev` in `turbo.json`.
- `COFFRA_DEV_ACCESS_TOKEN` (optional, development only, server only): access token of the dev user, sent as
  `Authorization: Bearer`. Put it in `.env.development.local` (only `next dev` reads it). A token set with
  `NODE_ENV=production` stops the server at start (it logs the reason and answers 500). How to get one is in
  `.env.example`. Declared as `passThroughEnv` of `dev` in `turbo.json`.

## Don't touch

- Generated: `.next/`, `next-env.d.ts`. API schema types live in `@lukasbriza/coffra-api`.
- Scaffolded from `templates/app-next`, but the app has left the template (no MUI, the API only on the server). This file
  wins over the template and the `coding-conventions` skill; a change of a shared convention still goes to the template.
