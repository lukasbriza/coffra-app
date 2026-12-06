import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EXPENSE_ROW_COUNT, INCOME_ROW_COUNT } from './constants'
import { MonthTrendSkeleton } from './month-trend-skeleton'
import { RingCardSkeleton } from './ring-card-skeleton'
import { SegmentedControlSkeleton } from './segmented-control-skeleton'
import { ShareListSkeleton } from './share-list-skeleton'
import { VerdictSkeleton } from './verdict-skeleton'

/** The words of a skeleton: only placeholder letters, never a sentence a reader could take for data. */
const readableText = (element: Element) => element.textContent.replaceAll(/[xX\s]/g, '')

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
