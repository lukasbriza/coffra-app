import path from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  // tsconfig sets `jsx: preserve` for Next, so Vite has to compile JSX itself, with the automatic runtime.
  oxc: { jsx: { runtime: 'automatic' } },
  resolve: {
    alias: {
      // `server-only` throws outside a React Server Components build; the tests import server modules directly.
      'server-only': path.join(import.meta.dirname, 'node_modules/server-only/empty.js'),
      '@': path.join(import.meta.dirname, 'src'),
    },
  },
  test: {
    // Node by default (env, API client, instrumentation). A component spec opts into jsdom with
    // `// @vitest-environment jsdom` on its first line.
    environment: 'node',
    include: ['src/**/*.spec.{ts,tsx}'],
    setupFiles: ['vitest.setup.ts'],
  },
})
