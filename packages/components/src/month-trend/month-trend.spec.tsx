import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { MonthTrend } from './month-trend'
import type { MonthTrendMonth, MonthTrendProps } from './month-trend.types'

const LABEL = 'Příjmy, výdaje a rozdíl po měsících, CZK: červen 52 000 / 25 398 / +26 602'

const month = (id: string, short: string, name: string, expense: string, net: string): MonthTrendMonth => ({
  id,
  short,
  name,
  income: '52 000,00 Kč',
  expense,
  net: { value: net, tone: 'positive' },
})

const MONTHS = [
  month('2026-09', 'zář', 'září 2026', '24 698,00 Kč', '+27 302,00 Kč'),
  month('2026-10', 'říj', 'říjen 2026', '23 968,00 Kč', '+28 032,00 Kč'),
  month('2026-11', 'lis', 'listopad 2026', '30 878,00 Kč', '+21 122,00 Kč'),
]

const props: MonthTrendProps = {
  title: 'Po měsících',
  caption: 'září – listopad 2026, CZK za měsíc',
  names: { income: 'Příjmy', expense: 'Výdaje', net: 'Rozdíl' },
  chart: {
    label: LABEL,
    axis: ['60 000 Kč', '40 000 Kč', '20 000 Kč', '0 Kč'],
    income: { line: 'M0,1', below: 'M0,2', above: 'M0,3' },
    expense: { line: 'M0,4', below: 'M0,5', above: 'M0,6' },
    months: MONTHS,
  },
  note: 'Součty zahrnují i plánované platby do 30. 11. 2026.',
}

/** The props with another set of months. */
const withMonths = (months: MonthTrendMonth[]): MonthTrendProps => ({ ...props, chart: { ...props.chart, months } })

const NOVEMBER = 'listopad 2026 Příjmy 52 000,00 Kč Výdaje 30 878,00 Kč Rozdíl +21 122,00 Kč'

const renderTrend = (given: MonthTrendProps = props) => {
  const view = render(<MonthTrend {...given} />)

  return { ...view, user: userEvent.setup() }
}

const getCard = () => screen.getByRole('region', { name: props.title })

const getMonth = (name: string) => screen.getByRole('button', { name: new RegExp(`^${name}`) })

/** The months whose figures are on the screen. */
const getShown = () => screen.getAllByRole('button').filter((button) => Object.hasOwn(button.dataset, 'active'))

const getLayer = (layer: string) => screen.getByRole('img').querySelector(`[data-layer="${CSS.escape(layer)}"]`)

const getNetKey = () => within(screen.getByRole('list')).getByText('Rozdíl').querySelector('[data-mark="net"]')

/** jsdom lays nothing out: gives the three zones the widths 40, 60 and 40, as the stylesheet would. */
const layZones = () => {
  for (const [index, button] of screen.getAllByRole('button').entries()) {
    button.getBoundingClientRect = () => ({ right: [40, 100, 140][index] }) as DOMRect
  }
}

describe('MonthTrend', () => {
  it('is named by its title and carries the caption and the note', () => {
    renderTrend()

    expect(within(getCard()).getByRole('heading', { level: 2 })).toHaveTextContent(props.title)
    expect(getCard()).toHaveTextContent(props.caption)
    expect(getCard()).toHaveTextContent(props.note)
  })

  it('names the three marks in the legend', () => {
    renderTrend()

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Příjmy', 'Výdaje', 'Rozdíl'])
  })

  it('draws the lines with a text alternative, stretched over the card', () => {
    renderTrend()

    const drawing = screen.getByRole('img', { name: LABEL })

    expect(drawing).toHaveAttribute('viewBox', '0 0 600 200')
    expect(drawing).toHaveAttribute('preserveAspectRatio', 'none')
    expect(getLayer('income-line')).toHaveAttribute('d', 'M0,1')
    expect(getLayer('expense-line')).toHaveAttribute('d', 'M0,4')
    expect(getLayer('income-line')).toHaveAttribute('vector-effect', 'non-scaling-stroke')
  })

  it.each([
    ['gain', 'M0,2', 'M0,6'],
    ['loss', 'M0,5', 'M0,3'],
  ])('clips the area of a %s to the other line', (layer, area, clip) => {
    renderTrend()

    const id = /^url\(#(.+)\)$/.exec(getLayer(layer)?.getAttribute('clip-path') ?? '')?.[1]
    const clipPath = [...screen.getByRole('img').querySelectorAll('clipPath')].find((element) => element.id === id)

    expect(getLayer(layer)).toHaveAttribute('d', area)
    expect(clipPath?.querySelector('path')).toHaveAttribute('d', clip)
  })

  it('writes the labels of the axis and of the months', () => {
    renderTrend()

    for (const text of [...props.chart.axis, 'zář', 'říj', 'lis']) {
      expect(screen.getByText(text)).toBeInTheDocument()
    }
  })

  it.each([
    ['positive', false],
    ['negative', true],
  ] as const)('marks a loss in the legend only with a %s month', (tone, marked) => {
    renderTrend(withMonths([MONTHS[0], { ...MONTHS[1], net: { value: '-1,00 Kč', tone } }]))

    expect(Object.hasOwn((getNetKey() as HTMLElement | null)?.dataset ?? {}, 'loss')).toBe(marked)
  })

  it('has one button per month, holding its figures', () => {
    renderTrend()

    expect(screen.getAllByRole('button')).toHaveLength(3)
    expect(getMonth('listopad')).toHaveAccessibleName(NOVEMBER)
    expect(getShown()).toEqual([])
  })

  it('shows the same figures of a month to the pointer and to the keyboard', async () => {
    const { user } = renderTrend()

    await user.hover(getMonth('listopad'))
    const [hovered, ...others] = getShown()

    expect(others).toEqual([])
    expect(hovered).toHaveTextContent(NOVEMBER)

    await user.unhover(hovered)
    expect(getShown()).toEqual([])

    await user.tab()
    await user.keyboard('{End}')

    expect(getShown()).toEqual([hovered])
    expect(hovered).toHaveFocus()
    expect(hovered).toHaveTextContent(NOVEMBER)
  })

  it('is one stop of the Tab key', async () => {
    const { user } = renderTrend()

    await user.tab()
    expect(getMonth('září')).toHaveFocus()

    await user.tab()
    expect(document.body).toHaveFocus()
    expect(getShown()).toEqual([])
  })

  it.each([
    ['{ArrowRight}', 'říjen'],
    ['{ArrowLeft}', 'září'],
    ['{End}', 'listopad'],
    ['{End}{Home}', 'září'],
    ['{End}{ArrowRight}', 'listopad'],
    ['{End}{ArrowLeft}', 'říjen'],
  ])('moves from the first month with %s to %s', async (keys, name) => {
    const { user } = renderTrend()

    await user.tab()
    await user.keyboard(keys)

    expect(getMonth(name)).toHaveFocus()
    expect(getShown()).toEqual([getMonth(name)])
  })

  it('comes back to the month it left', async () => {
    const { user } = renderTrend()

    await user.tab()
    await user.keyboard('{ArrowRight}')
    await user.tab()
    await user.tab({ shift: true })

    expect(getMonth('říjen')).toHaveFocus()
  })

  it('hides the figures on Escape and keeps the focus', async () => {
    const { user } = renderTrend()

    await user.tab()
    await user.keyboard('{Escape}')

    expect(getShown()).toEqual([])
    expect(getMonth('září')).toHaveFocus()

    await user.hover(getMonth('listopad'))
    await user.unhover(getMonth('listopad'))

    expect(getShown()).toEqual([])
  })

  it('hides on Escape the figures the pointer brought up', async () => {
    const { user } = renderTrend()

    await user.hover(getMonth('říjen'))
    await user.keyboard('{Escape}')

    expect(getShown()).toEqual([])
  })

  it('goes back to the focused month when the pointer leaves', async () => {
    const { user } = renderTrend()

    await user.tab()
    await user.hover(getMonth('listopad'))
    expect(getShown()).toEqual([getMonth('listopad')])

    await user.unhover(getMonth('listopad'))

    expect(getShown()).toEqual([getMonth('září')])
  })

  it('focuses a clicked month, also where the browser does not', async () => {
    const { user } = renderTrend()

    fireEvent.click(getMonth('říjen'))

    expect(getMonth('říjen')).toHaveFocus()
    expect(getShown()).toEqual([getMonth('říjen')])

    await user.keyboard('{Escape}')
    fireEvent.click(getMonth('říjen'))

    expect(getShown()).toEqual([getMonth('říjen')])
  })

  describe('with a finger', () => {
    it.each([
      [-20, 'září'],
      [39, 'září'],
      [41, 'říjen'],
      [139, 'listopad'],
      [400, 'listopad'],
    ])('shows the month under the position %d, whatever zone the finger landed on', (clientX, name) => {
      renderTrend()
      layZones()

      fireEvent.pointerMove(getMonth('září'), { pointerType: 'touch', clientX })

      expect(getShown()).toEqual([getMonth(name)])
    })

    it('keeps the month the finger was lifted over', () => {
      renderTrend()
      layZones()

      fireEvent.pointerMove(getMonth('září'), { pointerType: 'touch', clientX: 120 })
      fireEvent.pointerUp(getMonth('září'), { pointerType: 'touch', clientX: 120 })
      // The pointer leaves the row of zones, as a finger does right after it is lifted.
      fireEvent.pointerOut(getMonth('září'), { pointerType: 'touch', relatedTarget: document.body })

      expect(getMonth('listopad')).toHaveFocus()
      expect(getShown()).toEqual([getMonth('listopad')])
    })

    it('leaves the mouse to the zone it is over', () => {
      renderTrend()
      layZones()

      fireEvent.pointerMove(getMonth('září'), { pointerType: 'mouse', clientX: 120 })
      fireEvent.pointerUp(getMonth('září'), { pointerType: 'mouse', clientX: 120 })

      expect(getShown()).toEqual([])
      expect(document.body).toHaveFocus()
    })
  })

  it('keeps a stop of the Tab key when another period brings fewer months', async () => {
    const { rerender, user } = renderTrend()

    await user.tab()
    await user.keyboard('{End}')
    await user.tab()
    rerender(<MonthTrend {...withMonths(MONTHS.slice(0, 2))} />)
    await user.tab({ shift: true })

    expect(getMonth('říjen')).toHaveFocus()
  })
})
