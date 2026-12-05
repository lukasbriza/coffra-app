import type { Meta, StoryObj } from '@storybook/react-vite'

import { Sum } from '../../src/index'

const meta = {
  component: Sum,
  title: 'Sum',
  args: {
    income: { name: 'Příjmy', caption: 'za 6 měsíců', value: '312 000,00 Kč' },
    expense: { name: 'Výdaje', caption: 'za 6 měsíců', value: '153 158,00 Kč' },
    investable: { name: 'Lze investovat', caption: 'z příjmů za 6 měsíců', value: '50,9 %' },
  },
  parameters: { surface: 'band' },
} satisfies Meta<typeof Sum>

type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Without income there is no share to show. */
export const NoIncome: Story = {
  args: {
    income: { name: 'Příjmy', caption: 'za 6 měsíců', value: '0,00 Kč' },
    investable: { name: 'Lze investovat', caption: 'z příjmů za 6 měsíců', value: null },
  },
}

export const LargeNumbers: Story = {
  args: {
    income: { name: 'Příjmy', caption: 'za 1 rok', value: '987 654 321,00 Kč' },
    expense: { name: 'Výdaje', caption: 'za 1 rok', value: '876 543 210,00 Kč' },
    investable: { name: 'Lze investovat', caption: 'z příjmů za 1 rok', value: '11,2 %' },
  },
}

export const Tablet: Story = { globals: { viewport: { value: 'tablet' } } }

export const Phone: Story = { globals: { viewport: { value: 'phone' } } }

export default meta
