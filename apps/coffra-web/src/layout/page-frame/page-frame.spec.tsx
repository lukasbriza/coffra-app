// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { PageBand } from './page-band'
import { PageContent } from './page-content'

describe('PageBand', () => {
  it('is busy and stale only when it is told so', () => {
    const { container, rerender } = render(<PageBand>band</PageBand>)

    expect(container.firstElementChild).not.toHaveAttribute('aria-busy')
    expect(container.firstElementChild).not.toHaveAttribute('data-stale')

    rerender(
      <PageBand busy stale>
        band
      </PageBand>,
    )

    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(container.firstElementChild).toHaveAttribute('data-stale', 'true')
  })

  it('can wait for its data without dimming what it shows', () => {
    const { container } = render(<PageBand busy>band</PageBand>)

    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(container.firstElementChild).not.toHaveAttribute('data-stale')
  })
})

describe('PageContent', () => {
  it('is busy and stale only when it is told so', () => {
    const { container, rerender } = render(<PageContent>content</PageContent>)

    expect(container.firstElementChild).not.toHaveAttribute('data-stale')

    rerender(
      <PageContent busy stale>
        content
      </PageContent>,
    )

    expect(container.firstElementChild).toHaveAttribute('aria-busy', 'true')
    expect(container.firstElementChild).toHaveAttribute('data-stale', 'true')
  })
})
