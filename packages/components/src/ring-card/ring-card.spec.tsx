import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { RingCard } from './ring-card'
import type { RingCardProps } from './ring-card.types'

const LABEL = 'Výdaje podle kategorií: Bydlení 65,8 %, Ostatní 1,5 %'

const props: RingCardProps = {
  title: 'Výdaje za 6 měsíců',
  caption: 'podle kategorií, CZK',
  total: '153 158,00 Kč',
  emptyText: 'Žádné výdaje',
  chart: {
    label: LABEL,
    centre: { name: 'Bydlení', share: '65,8 %' },
    slices: [
      { id: 'housing', color: 1, d: 'M0,0L1,1Z', name: 'Bydlení', amount: '100 800,00 Kč', share: '65,8 %' },
      { id: 'other', color: 'other', d: 'M0,0L2,2Z', name: 'Ostatní (2)', amount: '2 340,00 Kč', share: '1,5 %' },
    ],
  },
}

const getCard = () => screen.getByRole('article', { name: props.title })

describe('RingCard', () => {
  it('is named by its title and carries the caption and the total', () => {
    render(<RingCard {...props} />)

    expect(within(getCard()).getByRole('heading', { level: 3 })).toHaveTextContent(props.title)
    expect(getCard()).toHaveTextContent(props.caption)
    expect(getCard()).toHaveTextContent(props.total)
  })

  it('draws a path for every slice in its colour, with a text alternative', () => {
    render(<RingCard {...props} />)

    const drawing = within(getCard()).getByRole('img', { name: LABEL })
    const paths = [...drawing.querySelectorAll('path')]

    expect(paths.map((path) => [path.getAttribute('d'), path.dataset.color])).toEqual([
      ['M0,0L1,1Z', '1'],
      ['M0,0L2,2Z', 'other'],
    ])
    expect(drawing).toHaveAttribute('viewBox', '-88 -88 176 176')
  })

  it('names every slice in the legend, in the order of the ring', () => {
    render(<RingCard {...props} />)

    const rows = within(within(getCard()).getByRole('list')).getAllByRole('listitem')

    expect(rows.map((row) => row.textContent)).toEqual([
      'Bydlení 100 800,00 Kč 65,8 %',
      'Ostatní (2) 2 340,00 Kč 1,5 %',
    ])
  })

  it('writes the largest category in the hole of the ring', () => {
    render(<RingCard {...props} />)

    expect(within(getCard()).getAllByText('Bydlení')).toHaveLength(2)
    expect(within(getCard()).getAllByText('65,8 %')).toHaveLength(2)
  })

  it('says that the side is empty and draws no ring', () => {
    render(<RingCard {...props} chart={null} total="0,00 Kč" />)

    expect(getCard()).toHaveTextContent(props.emptyText)
    expect(getCard()).toHaveTextContent('0,00 Kč')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('does not say it is empty beside a ring', () => {
    render(<RingCard {...props} />)

    expect(screen.queryByText(props.emptyText)).not.toBeInTheDocument()
  })
})
