import react from '@lukasbriza/eslint-config/react'

const PRESENTATIONAL = 'Components are presentational: the app passes final texts and geometry in props.'

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...react,
  { files: ['**/*.{ts,tsx,cts,mts}'], languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
  { rules: { 'react/jsx-props-no-spreading': 'off' } },
  {
    files: ['src/**/*.spec.{ts,tsx}', 'vitest.setup.ts'],
    rules: { 'import/no-extraneous-dependencies': ['error', { devDependencies: true }] },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['next', 'next/*'],
              message: `${PRESENTATIONAL} The app renders links through the renderLink prop.`,
            },
            {
              group: ['@lukasbriza/coffra-logic', '@lukasbriza/coffra-logic/*'],
              message: `${PRESENTATIONAL} The app builds props from the view-model.`,
            },
            {
              group: ['@lukasbriza/coffra-api', '@lukasbriza/coffra-api/*'],
              message: `${PRESENTATIONAL} The app loads the data.`,
            },
            {
              group: ['@mui/*', '@emotion/*'],
              message: 'Components are styled by CSS modules, so they can render on the server.',
            },
          ],
        },
      ],
      'no-restricted-globals': ['error', { name: 'Intl', message: `${PRESENTATIONAL} The app formats them.` }],
      'no-restricted-properties': [
        'error',
        ...['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString'].map((property) => ({
          property,
          message: `${PRESENTATIONAL} The app formats them.`,
        })),
      ],
    },
  },
]
