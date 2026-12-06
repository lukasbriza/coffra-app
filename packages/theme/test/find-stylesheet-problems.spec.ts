import { describe, expect, it } from 'vitest'

import { findStylesheetProblems } from '../src/find-stylesheet-problems'

describe('findStylesheetProblems', () => {
  it.each([
    '.a { color: var(--color-text-primary); }',
    '@media (max-width: 1024px) { .a { display: none; } }',
    '@media (max-width: 600px) { .a { gap: calc(var(--size-touch) - var(--space-2)); } }',
    '@media print { body { margin: 0; } }',
    '@media (prefers-reduced-motion: reduce) { .a { animation: none; } }',
    '/* a comment may name #fff or var(--anything) */ .a { margin: 0; }',
  ])('accepts %s', (css) => {
    expect(findStylesheetProblems(css)).toEqual([])
  })

  it.each([
    ['.a { color: #fff; }', 'bare colour #fff'],
    ['.a { color: var(--color-unknown); }', 'unknown property --color-unknown'],
    ['@media (max-width: 800px) { .a { margin: 0; } }', 'media query (max-width: 800px)'],
    ['@media (min-width: 600px) { .a { margin: 0; } }', 'media query (min-width: 600px)'],
  ])('reports %s', (css, problem) => {
    expect(findStylesheetProblems(css)).toEqual([problem])
  })
})
