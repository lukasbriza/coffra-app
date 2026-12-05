# coffra-web

The web app of Coffra: Next.js 16 (App Router), React 19, `cs` and `en`.

## Getting started

With Docker running, `pnpm dev:local` starts the dev services, the API and the web and writes a token of the dev user to
`.env.development.local` (`--seed` also replaces the data of the dev user with the demo data). Stop a running web first.
`apps/coffra-be/.env` has to exist. The steps by hand:

The web reads its data from the coffra API (`apps/coffra-be`) on the server, so run the API first (see
`apps/coffra-be/README.md`); it listens on port 3000.

```bash
cp .env.example .env.local   # API_BASE_URL=http://localhost:3000
pnpm turbo run build --filter="@lukasbriza/coffra-web^..."   # the workspace packages the web reads from dist/
pnpm dev
```

Open [http://localhost:3001](http://localhost:3001). The app runs on port 3001, next to the API on 3000.

The API answers 401 without a token. Sign in once as the dev user and give the web the access token: the steps are in
`.env.example` (`COFFRA_DEV_ACCESS_TOKEN`, in `.env.development.local`). It lasts 15 minutes by default; restart
`pnpm dev` after you change it.

`API_BASE_URL` is required by `pnpm dev` and `pnpm start`: without it, or with a value that is not an `http(s)` origin,
the server logs the reason at start and answers 500. `pnpm build` does not need it.
