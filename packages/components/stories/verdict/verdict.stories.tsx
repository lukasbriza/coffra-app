import type { Meta, StoryObj } from '@storybook/react-vite'

import { Sum, Verdict } from '../../src/index'
import type { SumProps, VerdictProps } from '../../src/index'

const sum: SumProps = {
  income: { name: 'Příjmy', caption: 'za 6 měsíců', value: '312 000,00 Kč' },
  expense: { name: 'Výdaje', caption: 'za 6 měsíců', value: '153 158,00 Kč' },
  investable: { name: 'Lze investovat', caption: 'z příjmů za 6 měsíců', value: '50,9 %' },
}

/** Builds the render of a story: a verdict with its sum beside it, as the dashboard composes them. */
const withSum = (terms: SumProps) => {
  const VerdictWithSum = (args: VerdictProps) => (
    <Verdict {...args}>
      <Sum {...terms} />
    </Verdict>
  )

  return VerdictWithSum
}

const meta = {
  component: Verdict,
  title: 'Verdict',
  args: {
    text: 'Vydělali jste víc, než jste utratili',
    amount: { value: '+158 842,00', unit: 'Kč', tone: 'positive' },
    caption: 'Rozdíl za 6 měsíců, 1. 6. – 30. 11. 2026',
  },
  argTypes: { children: { control: false } },
  parameters: { surface: 'band' },
  render: withSum(sum),
} satisfies Meta<typeof Verdict>

type Story = StoryObj<typeof meta>

export const Positive: Story = {}

export const Negative: Story = {
  args: {
    text: 'Utratili jste víc, než jste vydělali',
    amount: { value: '-12 400,00', unit: 'Kč', tone: 'negative' },
  },
  render: withSum({
    ...sum,
    expense: { ...sum.expense, value: '324 400,00 Kč' },
    investable: { ...sum.investable, value: '-4,0 %' },
  }),
}

export const Zero: Story = {
  args: {
    text: 'Utratili jste přesně tolik, kolik jste vydělali',
    amount: { value: '0,00', unit: 'Kč', tone: 'plain' },
  },
  render: withSum({
    ...sum,
    expense: { ...sum.expense, value: '312 000,00 Kč' },
    investable: { ...sum.investable, value: '0,0 %' },
  }),
}

export const NoIncome: Story = {
  args: {
    text: 'Utratili jste víc, než jste vydělali',
    amount: { value: '-153 158,00', unit: 'Kč', tone: 'negative' },
  },
  render: withSum({
    ...sum,
    income: { ...sum.income, value: '0,00 Kč' },
    investable: { ...sum.investable, value: null },
  }),
}

export const LargeNumbers: Story = {
  args: { amount: { value: '+111 111 111,00', unit: 'Kč', tone: 'positive' } },
  render: withSum({
    ...sum,
    income: { ...sum.income, value: '987 654 321,00 Kč' },
    expense: { ...sum.expense, value: '876 543 210,00 Kč' },
    investable: { ...sum.investable, value: '11,2 %' },
  }),
}

export const Tablet: Story = { globals: { viewport: { value: 'tablet' } } }

export const Phone: Story = { globals: { viewport: { value: 'phone' } } }

export default meta
