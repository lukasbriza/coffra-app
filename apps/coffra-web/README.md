# coffra-web

The web app of Coffra: Next.js 16 (App Router), React 19, `cs` and `en`. Today it has one screen, the dashboard of
income and expense per category and month.

The web reads every figure from the coffra API (`apps/coffra-be`), on the server only: the browser never calls the API.
Developer and agent notes live in [CLAUDE.md](./CLAUDE.md), the design in [design/](./design/). This file is about
running it.

## Contents

- [Requirements](#requirements)
- [Run it locally](#run-it-locally)
- [Environment variables](#environment-variables)
- [Where things are](#where-things-are)
- [Storybook](#storybook)
- [Scripts](#scripts)
- [Troubleshooting](#troubleshooting)

## Requirements

- Node **22.12 or newer** and pnpm **9.4** through corepack (`corepack enable`).
- Docker with Compose v2, for the dev services of the API (Postgres, Redis, Keycloak).
- `apps/coffra-be/.env`: `cp apps/coffra-be/.env.example apps/coffra-be/.env` (it works as it is).
- Free local ports `3001` (the web), `3000` (the API), `6006` (Storybook) and the ports of the dev services listed in
  [`apps/coffra-be/README.md`](../coffra-be/README.md#requirements).
- Network access for `pnpm build`: `next/font` downloads Urbanist.

From the repository root:

```bash
corepack enable
pnpm install
```

## Run it locally

### In one command

With Docker running, in `apps/coffra-web`:

```bash
pnpm dev:local          # or: pnpm dev:local --seed
```

It starts the dev services, applies the migrations, builds the workspace packages the web reads from `dist/`, starts
the API (if it is not running yet), signs the dev user in, writes the access token to `.env.development.local` and
starts the web. `--seed` also runs `pnpm db:seed` of the API, which **replaces all data of the dev user** with 12 months
of demo data.

The token lasts 12 hours, because `dev:local` starts the API with `JWT_ACCESS_TTL_SECONDS=43200`. Stop a running web
first: the script starts its own on port 3001. When the API already runs, it keeps its own token lifetime (15 minutes
by default).

Open <http://localhost:3001/cs>. `Ctrl+C` stops the web and the API; `pnpm --filter @lukasbriza/coffra-be infra:down`
stops the dev services.

### By hand

1. **The API.** In `apps/coffra-be`, as its [README](../coffra-be/README.md#run-it-locally) describes:

   ```bash
   pnpm infra:up           # Postgres, Redis and Keycloak (Keycloak needs ~30 s)
   pnpm prisma:deploy      # the migrations
   pnpm dev                # the API on http://localhost:3000
   pnpm db:seed            # optional, in a second terminal: demo data of the dev user (replaces their data)
   ```

2. **The env.** In `apps/coffra-web`:

   ```bash
   cp .env.example .env.local
   ```

3. **The token.** The API answers 401 without one. Open <http://localhost:3000/api/auth/login>, log in as
   `dev@coffra.local` / `dev` and copy `accessToken` from the JSON the callback answers. Put it in
   `.env.development.local`:

   ```bash
   COFFRA_DEV_ACCESS_TOKEN="<accessToken>"
   ```

   It lasts 15 minutes. Then repeat this step and restart `pnpm dev`: the web reads the token at start.

4. **The packages.** The web reads `coffra-api`, `coffra-components`, `coffra-logic`, `coffra-styles`, `coffra-theme`
   and `coffra-tokens` from their `dist/`. Build them, from the repository root:

   ```bash
   pnpm turbo run build --filter="@lukasbriza/coffra-web^..."
   ```

   Build them again after a change in a package.

5. **The web.** In `apps/coffra-web`:

   ```bash
   pnpm dev                # http://localhost:3001
   ```

The root redirects to `/en`; `/cs` is the Czech version. The period and the currency are in the URL:
`/cs?period=1y&currency=EUR` (`3m`, `6m` or `1y`; the default is `6m`).

## Environment variables

`.env.example` describes each of them. `.env.local` holds what every mode reads, `.env.development.local` what only
`next dev` reads. Both are gitignored: never commit them.

| Variable                  | Read by                      | Required                       | What it is                                                                                                             |
| ------------------------- | ---------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `API_BASE_URL`            | the server                   | `pnpm dev`, `pnpm start`       | Origin of the API without a path: `http://localhost:3000`. Missing or not an `http(s)` origin: the server answers 500. |
| `COFFRA_DEV_ACCESS_TOKEN` | the server, development only | no (without it the API is 401) | Access token of the dev user. Set with `NODE_ENV=production`, it stops the server (500).                               |
| `NEXT_PUBLIC_META_ROBOTS` | the build                    | no                             | Content of `<meta name="robots">`, inlined at build time.                                                              |

`pnpm build` reads neither `API_BASE_URL` nor the token.

## Where things are

| Path                     | Holds                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `src/app/[locale]/`      | Routes only. Each route file re-exports its implementation from a module.                                   |
| `src/modules/dashboard/` | The dashboard: `page.tsx` loads the data on the server, plus `loading`, `error`, `not-found`, `components`. |
| `src/layout/`            | The root and web layouts, the font, `app-frame` (navigation) and `page-frame` (the page grid).              |
| `src/lib/api/`           | Every call of the API, one function per endpoint. Server only.                                              |
| `src/lib/session/`       | `getAccessToken()`: the one place that knows the token.                                                     |
| `src/lib/format/`        | Formats of amounts, shares, dates and months.                                                               |
| `src/lib/env/`           | The server env, validated at start.                                                                         |
| `src/i18n/`              | Locales `cs` and `en` and their dictionaries.                                                               |
| `src/mocks/`             | Fixtures of the specs. A spec sits next to the file it tests.                                               |
| `design/`                | The design of the screens and its reports.                                                                  |
| `scripts/dev-local.mjs`  | `pnpm dev:local`.                                                                                           |

The web shares code through workspace packages:

| Package                         | Folder                | Holds                                                                                  |
| ------------------------------- | --------------------- | -------------------------------------------------------------------------------------- |
| `@lukasbriza/coffra-api`        | `packages/api`        | The typed client of the API.                                                           |
| `@lukasbriza/coffra-logic`      | `packages/logic`      | Amounts, shares, the view model and chart geometry, shared with the mobile app.        |
| `@lukasbriza/coffra-components` | `packages/components` | The components of the design (CSS Modules), with stories.                              |
| `@lukasbriza/coffra-theme`      | `packages/theme`      | The design tokens as CSS custom properties (`theme.css`) and the base styles.          |
| `@lukasbriza/coffra-styles`     | `packages/styles`     | Shared CSS Modules (typography and more).                                              |
| `@lukasbriza/coffra-tokens`     | `packages/tokens`     | The design tokens, framework free; `coffra-theme` generates its properties from these. |

## Storybook

The stories of `coffra-components`, `coffra-styles` and `coffra-theme` run in `apps/storybook`. From the repository
root:

```bash
pnpm turbo run build --filter="@lukasbriza/coffra-storybook^..."   # the packages the stories read from dist/
pnpm --filter @lukasbriza/coffra-storybook dev                     # http://localhost:6006
```

Storybook needs neither the API nor a token. The stories live in each package, in `packages/<package>/stories/`.

## Scripts

Run in `apps/coffra-web`.

| Script                      | What it does                                                                |
| --------------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`                  | The web on port 3001, with hot reload.                                      |
| `pnpm dev:local [--seed]`   | The dev services, the API, a token and the web (see above).                 |
| `pnpm build` / `pnpm start` | The production build / starts it on port 3001 (needs `API_BASE_URL`).       |
| `pnpm test`                 | vitest specs. They need the built packages (step 4), but no API and no env. |
| `pnpm lint` / `pnpm ts`     | ESLint / the type check.                                                    |

## Troubleshooting

- **401 or "session lapsed" on the page:** the token is missing or expired. Get a new one (step 3) or run
  `pnpm dev:local` again, then restart the web.
- **500 at start:** the server log names the variable. `API_BASE_URL` is missing or wrong, or the token is set with
  `NODE_ENV=production`.
- **"Module not found" for a `@lukasbriza/coffra-*` package:** its `dist/` is missing. Build the packages (step 4).
- **404 on every route in `pnpm dev`:** stop the web, delete `.next/` and start it again.
