import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Sum } from './sum'
import type { SumProps } from './sum.types'

const props: SumProps = {
  income: { name: 'Příjmy', caption: 'za 6 měsíců', value: '312 000,00 Kč' },
  expense: { name: 'Výdaje', caption: 'za 6 měsíců', value: '153 158,00 Kč' },
  investable: { name: 'Lze investovat', caption: 'z příjmů za 6 měsíců', value: '50,9 %' },
}

describe('Sum', () => {
  it('shows income, expense and the share in this order, each with its period and icon', () => {
    const { container } = render(<Sum {...props} />)

    expect(container).toHaveTextContent(
      'Příjmy za 6 měsíců312 000,00 KčVýdaje za 6 měsíců153 158,00 KčLze investovat z příjmů za 6 měsíců50,9 %',
    )
    expect([...container.querySelectorAll('svg')].map((icon) => icon.dataset.icon)).toEqual([
      'income',
      'expense',
      'investable',
    ])
  })

  it('prints a dash for a share that does not exist', () => {
    render(<Sum {...props} investable={{ ...props.investable, value: null }} />)

    expect(screen.getByText('—')).toBeInTheDocument()
    expect(screen.queryByText('50,9 %')).not.toBeInTheDocument()
  })
})
