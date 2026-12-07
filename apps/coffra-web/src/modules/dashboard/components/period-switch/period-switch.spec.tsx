// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { Suspense, use, useEffect, useState } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { PeriodNavigationContext } from '@/shared/context/period-navigation'

import { BusyPageBand } from '../busy-page-band'
import { BusyPageContent } from '../busy-page-content'

import { PeriodSwitch } from './period-switch'

const { replace } = vi.hoisted(() => ({ replace: vi.fn<(url: string, options: { scroll: boolean }) => void>() }))

vi.mock('next/navigation', () => ({
  usePathname: () => '/cs',
  useRouter: () => ({ replace }),
  useSearchParams: () => new URLSearchParams('currency=EUR'),
}))

const never = new Promise<never>(vi.fn())

/** Stands in for the router: after a navigation the new page suspends, as one that waits for its data does. */
const NextPage = () => {
  const [data, setData] = useState<Promise<never>>()

  useEffect(() => {
    replace.mockImplementation(() => {
      setData(never)
    })
  }, [])

  if (data !== undefined) use(data)

  return null
}

const options = [
  { value: '3m', label: '3 měsíce' },
  { value: '6m', label: '6 měsíců' },
] as const

const renderSwitch = () =>
  render(
    <PeriodNavigationContext>
      <BusyPageBand>
        <PeriodSwitch label="Období" options={options} value="6m" />
      </BusyPageBand>
      <BusyPageContent />
      <Suspense>
        <NextPage />
      </Suspense>
    </PeriodNavigationContext>,
  )

const getBand = () => screen.getByRole('group', { name: 'Období' }).closest('[aria-busy]')

// The content is the second part that can be busy, after the band.
const getContent = () => document.querySelectorAll('[aria-busy]')[1]

describe('PeriodSwitch', () => {
  beforeEach(() => {
    replace.mockReset()
  })

  it('navigates to the chosen period, keeps the currency and the scroll position', () => {
    renderSwitch()

    fireEvent.click(screen.getByRole('button', { name: '3 měsíce' }))

    expect(replace).toHaveBeenCalledExactlyOnceWith('/cs?currency=EUR&period=3m', { scroll: false })
  })

  it('marks the band and the content as busy until the new data arrive', () => {
    renderSwitch()
    expect(getBand()).toHaveAttribute('aria-busy', 'false')
    expect(getContent()).toHaveAttribute('aria-busy', 'false')

    fireEvent.click(screen.getByRole('button', { name: '3 měsíce' }))

    expect(getBand()).toHaveAttribute('aria-busy', 'true')
    expect(getContent()).toHaveAttribute('aria-busy', 'true')
    // The page stays on screen, with the old period still pressed.
    expect(screen.getByRole('button', { name: '6 měsíců' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('does not navigate to the period on screen', () => {
    renderSwitch()

    fireEvent.click(screen.getByRole('button', { name: '6 měsíců' }))

    expect(replace).not.toHaveBeenCalled()
  })

  it('fails with a clear error without PeriodNavigationContext', () => {
    // React reports the thrown error to the console as well.
    vi.spyOn(console, 'error').mockImplementation(vi.fn())

    expect(() => render(<PeriodSwitch label="Období" options={options} value="6m" />)).toThrow(
      'usePeriodNavigationContext needs a PeriodNavigationContext above',
    )

    vi.restoreAllMocks()
  })
})
