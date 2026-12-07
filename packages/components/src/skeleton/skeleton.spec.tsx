import { readFileSync } from 'node:fs'
import path from 'node:path'

import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EXPENSE_ROW_COUNT, INCOME_ROW_COUNT } from './constants'
import { MonthTrendSkeleton } from './month-trend-skeleton'
import { RingCardSkeleton } from './ring-card-skeleton'
import { SegmentedControlSkeleton } from './segmented-control-skeleton'
import { ShareListSkeleton } from './share-list-skeleton'
import { VerdictSkeleton } from './verdict-skeleton'

/** The words of a skeleton: only placeholder letters, never a sentence a reader could take for data. */
const readableText = (element: Element) => element.textContent.replaceAll(/[xXZS\s]/g, '')

const readStylesheet = () =>
  readFileSync(path.join(import.meta.dirname, 'skeleton.module.css'), 'utf8').replaceAll(/\/\*[\s\S]*?\*\//g, '')

/** The selectors that make text transparent. A spec renders no stylesheet, so the wrapper is found by `inert`. */
const readHidingSelectors = () =>
  [...readStylesheet().matchAll(/([^{}]+)\{[^{}]*color: transparent/g)].map(([, selector = '']) =>
    selector.trim().replaceAll('.skeleton', '[inert]'),
  )

describe.each([
  ['VerdictSkeleton', <VerdictSkeleton key="verdict" />],
  ['SegmentedControlSkeleton', <SegmentedControlSkeleton key="segments" />],
  ['RingCardSkeleton', <RingCardSkeleton key="ring" />],
  ['MonthTrendSkeleton', <MonthTrendSkeleton key="trend" />],
  ['ShareListSkeleton', <ShareListSkeleton key="list" rows={EXPENSE_ROW_COUNT} />],
])('%s', (_name, skeleton) => {
  it('is hidden from assistive technology and cannot be focused', () => {
    const { container } = render(skeleton)

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(container.firstElementChild).toHaveAttribute('inert')
  })

  it('holds no text but placeholder letters', () => {
    const { container } = render(skeleton)

    expect(readableText(container)).toBe('')
  })

  it('has no placeholder letter the stylesheet leaves visible', () => {
    const { container } = render(skeleton)
    const hidden = readHidingSelectors()
    const visible = [...container.querySelectorAll('*')].filter(
      (element) =>
        [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) &&
        !hidden.some((selector) => element.matches(selector)),
    )

    expect(visible.map((element) => element.outerHTML)).toEqual([])
  })
})

describe('Skeleton shapes', () => {
  it('draws the number of rows of the list it is given', () => {
    const { container, rerender } = render(<ShareListSkeleton rows={INCOME_ROW_COUNT} />)

    expect(container.querySelectorAll('li')).toHaveLength(INCOME_ROW_COUNT)

    rerender(<ShareListSkeleton rows={EXPENSE_ROW_COUNT} />)

    expect(container.querySelectorAll('li')).toHaveLength(EXPENSE_ROW_COUNT)
  })

  it('draws a legend row for every slice of the ring', () => {
    const { container } = render(<RingCardSkeleton />)

    expect(container.querySelectorAll('ol > li')).toHaveLength(6)
  })

  it('tells the stylesheet which surface it stands on', () => {
    const band = render(<RingCardSkeleton />)
    const light = render(<MonthTrendSkeleton />)

    expect(band.container.firstElementChild).toHaveAttribute('data-surface', 'band')
    expect(light.container.firstElementChild).toHaveAttribute('data-surface', 'light')
  })
})

describe('Skeleton motion', () => {
  it('stops every pulse for a reader who asks for less motion, with the selectors that start it', () => {
    const [rules = '', reduced = ''] = readStylesheet().split('@media (prefers-reduced-motion: reduce)')
    const pulsing = [...rules.matchAll(/([^{}]+)\{[^{}]*animation: pulse/g)].map(([, selector = '']) => selector.trim())

    expect(pulsing).not.toHaveLength(0)
    for (const selector of pulsing) expect(reduced).toContain(selector)
  })
})
