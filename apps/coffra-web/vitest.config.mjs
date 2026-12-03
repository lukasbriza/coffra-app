import path from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      // `server-only` throws outside a React Server Components build; the tests import server modules directly.
      'server-only': path.join(import.meta.dirname, 'test/support/server-only.ts'),
      '@': path.join(import.meta.dirname, 'src'),
    },
  },
  test: {
    // Node by default (env, API client, instrumentation). A component spec opts into jsdom with
    // `// @vitest-environment jsdom` on its first line.
    environment: 'node',
    include: ['test/**/*.spec.{ts,tsx}'],
    setupFiles: ['test/setup.ts'],
  },
})
