import type { Meta, StoryObj } from '@storybook/react-vite'

import { ShareList } from '../../src/index'

import { expenseList, incomeList, largeList, longNameList, noIncomeList, rankedUncategorizedList } from './fixtures'

const meta = {
  component: ShareList,
  title: 'ShareList',
  args: expenseList,
} satisfies Meta<typeof ShareList>

type Story = StoryObj<typeof meta>

/** Five ranked categories, one in the rest and the transactions without a category. */
export const Expense: Story = {}

export const Income: Story = { args: incomeList }

export const LongName: Story = { args: longNameList }

export const WithoutCategoryRanked: Story = { args: rankedUncategorizedList }

export const NoIncome: Story = { args: noIncomeList }

export const Empty: Story = { args: { ...incomeList, rows: [] } }

export const LargeNumbers: Story = { args: largeList }

export const Wide1440: Story = { globals: { viewport: { value: 'desktop' } } }

export const Phone390: Story = { args: longNameList, globals: { viewport: { value: 'phone' } } }

export default meta
