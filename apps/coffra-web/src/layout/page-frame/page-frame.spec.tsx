// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { MAIN_ID } from './constants'
import { PageBand } from './page-band'
import { PageContent } from './page-content'
import { PageMain } from './page-main'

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

  it('marks itself as the dark band, so the focus ring in it takes the colour of the band', () => {
    const { container } = render(<PageBand>band</PageBand>)

    expect(container.firstElementChild).toHaveAttribute('data-surface', 'band')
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

  it('is no landmark of its own: the main landmark is the PageMain around it', () => {
    render(<PageContent>content</PageContent>)

    expect(screen.queryByRole('main')).not.toBeInTheDocument()
  })
})

describe('PageMain', () => {
  it('can take the focus of the skip link', () => {
    render(<PageMain>screen</PageMain>)

    expect(screen.getByRole('main')).toHaveAttribute('id', MAIN_ID)
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
  })

  it('is the one main landmark and holds the band and the content', () => {
    render(
      <PageMain>
        <PageBand>band</PageBand>
        <PageContent>content</PageContent>
      </PageMain>,
    )

    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getByRole('main')).toHaveTextContent('bandcontent')
  })
})
