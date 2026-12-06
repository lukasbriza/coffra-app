import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  EXPENSE_ROW_COUNT,
  INCOME_ROW_COUNT,
  MonthTrendSkeleton,
  RingCardSkeleton,
  SegmentedControlSkeleton,
  ShareListSkeleton,
  VerdictSkeleton,
} from '../../src/index'

const meta = {
  title: 'Skeleton',
  parameters: { layout: 'padded' },
} satisfies Meta

type Story = StoryObj<typeof meta>

export const Verdict: Story = {
  render: () => <VerdictSkeleton />,
  parameters: { surface: 'band' },
}

export const RingCard: Story = {
  render: () => <RingCardSkeleton />,
  parameters: { surface: 'band' },
}

export const SegmentedControl: Story = {
  render: () => <SegmentedControlSkeleton />,
  parameters: { surface: 'band' },
}

export const MonthTrend: Story = {
  render: () => <MonthTrendSkeleton />,
}

export const IncomeList: Story = {
  render: () => <ShareListSkeleton rows={INCOME_ROW_COUNT} />,
}

export const ExpenseList: Story = {
  render: () => <ShareListSkeleton rows={EXPENSE_ROW_COUNT} />,
}

export const Phone: Story = {
  render: () => <VerdictSkeleton />,
  parameters: { surface: 'band' },
  globals: { viewport: { value: 'phone' } },
}

export default meta
