import { configDefaults, defineConfig } from 'vitest/config'

/**
 * Importing anything from `src/modules/config` validates the environment (`ConfigModule.forRoot`), so every spec needs
 * a complete one. Set for the whole run, it is the same on every machine and in CI: `process.env` wins over a
 * developer's `.env`, which therefore changes nothing. Dummy values only, nothing is ever connected to. A spec that
 * needs other values stubs them itself (`vi.stubEnv`, see `test/e2e/auth/setup.ts`); the integration suite
 * (`test/integration/vitest.config.mjs`) takes it over with its own `DATABASE_URL`.
 */
export const TEST_ENV = {
  NODE_ENV: 'test',
  PORT: '3000',
  DATABASE_URL: 'postgresql://test:test@127.0.0.1:1/test',
  OIDC_ISSUER_URL: 'http://localhost:8080/realms/test',
  OIDC_CLIENT_ID: 'coffra-test',
  OIDC_CLIENT_SECRET: 'coffra-test-secret',
  OIDC_REDIRECT_URI: 'http://localhost:3000/api/auth/callback',
  OIDC_POST_LOGOUT_REDIRECT_URI: '',
  JWT_ACCESS_SECRET: 'test-access-secret-with-at-least-32-chars',
  JWT_REFRESH_SECRET: 'test-refresh-secret-with-at-least-32-chars',
  AUTH_CHECKS_SECRET: 'test-checks-secret-with-at-least-32-chars',
  JWT_ACCESS_TTL_SECONDS: '900',
  JWT_REFRESH_TTL_SECONDS: '2592000',
  CORS_ORIGINS: '',
  TRUST_PROXY_HOPS: '0',
  RATE_LIMIT_TTL_SECONDS: '60',
  RATE_LIMIT_MAX: '120',
  RATE_LIMIT_AUTH_MAX: '10',
  // The Redis of the dev compose, but a dummy here: the connection is lazy, and no spec of `pnpm test` sends it a
  // command (the whole-app specs get `fakeRedis()`, the specs of the limit count in memory, see `rate-limit-overrides`).
  REDIS_URL: 'redis://127.0.0.1:6389',
  SWAGGER_ENABLED: 'true',
}

export default defineConfig({
  test: {
    // A freshly scaffolded app has no tests yet — don't fail the pipeline.
    passWithNoTests: true,
    // The HTTP and e2e specs boot a Nest app each and open many short-lived loopback connections. With the default
    // (one worker per core but one) connection setup on some Windows machines stalls in steps of 10 s and the specs
    // run into the 5 s test and 10 s hook timeouts; few workers keep the run stable. `pnpm test:cov` raises both
    // timeouts to 30 s: the instrumented run is two to three times slower, and one stall would fail a test there.
    maxWorkers: 2,
    env: TEST_ENV,
    // The e2e specs are the heaviest on the network (a whole login against the fake IdP per test), so they run as a
    // project of their own: after the rest (`groupOrder`), one file at a time. `pnpm test:unit` / `pnpm test:e2e`
    // runs one of them. The integration specs need a Postgres and the image specs a Postgres and Docker, so they are
    // not part of this run at all: each has a config and a script of its own (`pnpm test:integration`,
    // `pnpm test:image`).
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['test/**/*.spec.ts'],
          exclude: [...configDefaults.exclude, 'test/e2e/**', 'test/integration/**', 'test/image/**'],
          sequence: { groupOrder: 0 },
        },
      },
      {
        extends: true,
        test: {
          name: 'e2e',
          include: ['test/e2e/**/*.spec.ts'],
          fileParallelism: false,
          sequence: { groupOrder: 1 },
        },
      },
    ],
  },
})
