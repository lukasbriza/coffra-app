// `pnpm dev:local` starts the dev services, the API and the web, and signs the dev user in for the web.
// `pnpm dev:local --seed` also replaces the data of the dev user with the demo data.
import { execSync, spawn } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const root = path.resolve(import.meta.dirname, '../../..')
const envFile = path.resolve(import.meta.dirname, '../.env.development.local')
const api = 'http://localhost:3000'

const run = (command) => execSync(command, { cwd: root, stdio: 'inherit' })
const start = (command, env) =>
  spawn(command, { cwd: root, stdio: 'inherit', shell: true, env: { ...process.env, ...env } })
const isApiUp = () =>
  fetch(`${api}/api/health`).then(
    (response) => response.ok,
    () => false,
  )
const cookiesOf = (response) =>
  response.headers
    .getSetCookie()
    .map((cookie) => cookie.split(';', 1)[0])
    .join('; ')

run('pnpm --filter @lukasbriza/coffra-be infra:up')
run('pnpm --filter @lukasbriza/coffra-be prisma:deploy')
run('pnpm turbo run build --filter="@lukasbriza/coffra-web^..."')

if (!(await isApiUp())) {
  // The web reads the token once, at start: make it last 12 hours instead of 15 minutes.
  start('pnpm --filter @lukasbriza/coffra-be dev', { JWT_ACCESS_TTL_SECONDS: '43200' })
  while (!(await isApiUp())) await delay(1000)
}

if (process.argv.includes('--seed')) run('pnpm --filter @lukasbriza/coffra-be db:seed')

// Sign in as the dev user the way a browser does: API -> Keycloak login form -> callback of the API.
const login = await fetch(`${api}/api/auth/login`, { redirect: 'manual' })
const page = await fetch(login.headers.get('location'), { redirect: 'manual' })
const [, action] = /id="kc-form-login"[^>]*action="([^"]+)"/.exec(await page.text())
const submitted = await fetch(action.replaceAll('&amp;', '&'), {
  method: 'POST',
  redirect: 'manual',
  headers: { cookie: cookiesOf(page) },
  body: new URLSearchParams({ username: 'dev@coffra.local', password: 'dev' }),
})
const callback = new URL(submitted.headers.get('location'))
const tokens = await fetch(`${api}${callback.pathname}${callback.search}`, { headers: { cookie: cookiesOf(login) } })
const { accessToken } = await tokens.json()
if (!accessToken) throw new Error(`Sign in failed: the callback answered ${tokens.status}.`)

const content = existsSync(envFile) ? readFileSync(envFile, 'utf8') : `API_BASE_URL="${api}"\n`
const line = `COFFRA_DEV_ACCESS_TOKEN="${accessToken}"`
const pattern = /^COFFRA_DEV_ACCESS_TOKEN=.*$/m
writeFileSync(envFile, pattern.test(content) ? content.replace(pattern, line) : `${content}\n${line}\n`)
process.stdout.write(`\nToken written to ${envFile}\nWeb: http://localhost:3001/cs\n\n`)

start('pnpm --filter @lukasbriza/coffra-web dev')
