import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ShareList } from './share-list'
import type { ShareListProps, ShareListRow } from './share-list.types'

const LONG_NAME = 'Dlouhá kategorie '.repeat(6).slice(0, 100).trim()

const housing: ShareListRow = {
  id: 'housing',
  color: 1,
  name: 'Bydlení',
  amount: '100 800,00 Kč',
  fill: '65.8%',
  shares: '65,8 % výdajů · 32,3 % příjmů',
}

const health: ShareListRow = {
  id: 'health',
  color: 'other',
  name: 'Zdraví',
  amount: '840,00 Kč',
  fill: '0.5%',
  shares: '0,5 % výdajů · 0,3 % příjmů',
}

const uncategorized: ShareListRow = {
  id: 'uncategorized',
  color: 'other',
  uncategorized: true,
  name: 'Bez kategorie',
  amount: '1 500,00 Kč',
  fill: '1%',
  shares: '1,0 % výdajů · 0,5 % příjmů',
}

const props: ShareListProps = {
  title: 'Kategorie výdajů',
  caption: 'za 6 měsíců, CZK, podíl na výdajích a na příjmech',
  emptyText: 'Žádné výdaje',
  rows: [housing, health, uncategorized],
}

const getCard = () => screen.getByRole('region', { name: props.title })

const getRows = () => within(getCard()).getAllByRole('listitem')

const getBar = (row: HTMLElement) => row.querySelector<HTMLElement>('[style]')

describe('ShareList', () => {
  it('is named by its title and carries the caption', () => {
    render(<ShareList {...props} />)

    expect(within(getCard()).getByRole('heading', { level: 2 })).toHaveTextContent(props.title)
    expect(getCard()).toHaveTextContent(props.caption)
  })

  it('writes the name, the amount and the shares of every category, in the order it got them', () => {
    render(<ShareList {...props} />)

    expect(getRows().map((row) => row.textContent)).toEqual([
      'Bydlení 100 800,00 Kč 65,8 % výdajů · 32,3 % příjmů',
      'Zdraví 840,00 Kč 0,5 % výdajů · 0,3 % příjmů',
      'Bez kategorie 1 500,00 Kč 1,0 % výdajů · 0,5 % příjmů',
    ])
  })

  it('fills the bar by the share, in the colour of the key', () => {
    render(<ShareList {...props} />)

    const [first, second] = getRows()

    expect(getBar(first)).toHaveStyle({ width: '65.8%' })
    expect([...first.querySelectorAll<HTMLElement>('[data-color]')].map(({ dataset }) => dataset.color)).toEqual([
      '1',
      '1',
    ])
    expect(getBar(second)).toHaveStyle({ width: '0.5%' })
    expect(getBar(second)).toHaveAttribute('data-color', 'other')
  })

  it('keeps the whole of a long name, also for the pointer', () => {
    render(<ShareList {...props} rows={[{ ...housing, name: LONG_NAME }]} />)

    expect(within(getCard()).getByText(LONG_NAME)).toHaveAttribute('title', LONG_NAME)
  })

  it('sets the row without a category apart', () => {
    render(<ShareList {...props} />)

    const [ranked, other, without] = getRows()

    expect(ranked).toHaveAttribute('data-layer', 'Share row')
    expect(other).toHaveAttribute('data-layer', 'Share row / Other')
    expect(without).toHaveAttribute('data-layer', 'Share row / Without category')
    expect(within(without).getByText('Bez kategorie')).toHaveAttribute('data-uncategorized')
    expect(within(other).getByText('Zdraví')).not.toHaveAttribute('data-uncategorized')
  })

  it('keeps the colour of its rank on a row without a category that the ring shows', () => {
    render(<ShareList {...props} rows={[{ ...uncategorized, color: 2 }]} />)

    const [without] = getRows()

    expect(without).toHaveAttribute('data-layer', 'Share row / Without category')
    expect(getBar(without)).toHaveAttribute('data-color', '2')
  })

  it('says in words that a side has nothing, without a list', () => {
    render(<ShareList {...props} rows={[]} />)

    expect(getCard()).toHaveTextContent(props.emptyText)
    expect(within(getCard()).queryByRole('list')).not.toBeInTheDocument()
  })
})
