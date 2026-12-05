import { describe, expect, it } from 'vitest'

import cs from './cs'
import en from './en'

type Texts = { readonly [key: string]: string | Texts }

/**
 * Lists the parameters of every text of a dictionary.
 *
 * @param texts - the dictionary or a part of it
 * @param path - key of that part, with a dot at its end
 * @returns one entry per text: its key and its sorted parameters
 */
const parametersOf = (texts: Texts, path = ''): [string, string[]][] =>
  Object.entries(texts).flatMap(([key, text]) =>
    typeof text === 'string'
      ? [[`${path}${key}`, (text.match(/\{\w+\}/g) ?? []).toSorted((first, second) => first.localeCompare(second))]]
      : parametersOf(text, `${path}${key}.`),
  )

describe('dictionaries', () => {
  // The type of `en` checks the keys; it cannot see inside a text.
  it('take the same parameters in every language', () => {
    expect(Object.fromEntries(parametersOf(en))).toEqual(Object.fromEntries(parametersOf(cs)))
  })
})
