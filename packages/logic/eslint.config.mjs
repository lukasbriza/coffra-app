import base from '@lukasbriza/eslint-config'

const BOUNDARY = 'coffra-logic is shared with the mobile app: no UI framework, no DOM, no Node, no formatting.'

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...base,
  { files: ['**/*.{ts,cts,mts}'], languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
  {
    files: ['src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['react', 'react/*', 'react-dom', 'react-dom/*'], message: `${BOUNDARY} No React.` },
            { group: ['next', 'next/*'], message: `${BOUNDARY} No Next.` },
            { group: ['react-native', 'react-native/*'], message: `${BOUNDARY} No React Native.` },
            { group: ['node:*'], message: `${BOUNDARY} No Node.` },
            {
              group: ['@lukasbriza/coffra-api', '@lukasbriza/coffra-api/*'],
              allowTypeImports: true,
              message: `${BOUNDARY} The contract is imported as a type only (import type).`,
            },
          ],
        },
      ],
      'no-restricted-globals': [
        'error',
        ...['window', 'document', 'Intl'].map((name) => ({ name, message: BOUNDARY })),
      ],
      'no-restricted-properties': [
        'error',
        ...['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString'].map((property) => ({
          property,
          message: BOUNDARY,
        })),
      ],
    },
  },
]
