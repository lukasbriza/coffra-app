import nextjs from '@lukasbriza/eslint-config/nextjs'

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ['**/*.generated.*', '.next/**', 'public/**', 'next.config.mjs', 'next-env.d.ts'],
  },
  ...nextjs,
  {
    files: ['src/**/*.spec.{ts,tsx}', 'vitest.setup.ts'],
    rules: { 'import/no-extraneous-dependencies': ['error', { devDependencies: true }] },
  },
  { files: ['**/*.{ts,tsx,cts,mts}'], languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
]
