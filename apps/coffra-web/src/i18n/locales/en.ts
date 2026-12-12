import type cs from './cs'
import type { Dictionary } from './types'

export default {
  navigation: {
    label: 'Main navigation',
    group: 'Money',
    overview: 'Overview',
    addTransaction: 'Add transaction',
    skip: 'Skip to content',
  },
  dashboard: {
    title: 'Overview',
    window: '{range} · {month} includes planned payments',
    controls: {
      currency: 'Currency',
      period: 'Period',
    },
    period: {
      '3m': '3 months',
      '6m': '6 months',
      '1y': '1 year',
    },
    forPeriod: {
      '3m': 'over 3 months',
      '6m': 'over 6 months',
      '1y': 'over 1 year',
    },
    verdict: {
      positive: 'You earned more than you spent',
      negative: 'You spent more than you earned',
      zero: 'You spent exactly what you earned',
      net: 'Net {period}, {range}',
    },
    sum: {
      income: 'Income',
      expense: 'Expenses',
      investable: 'Free to invest',
      investableCaption: 'of income {period}',
    },
    ring: {
      title: {
        income: 'Income {period}',
        expense: 'Expenses {period}',
      },
      caption: 'by category, {currency}',
      label: {
        income: 'Income by category: {slices}',
        expense: 'Expenses by category: {slices}',
      },
      empty: {
        income: 'No income',
        expense: 'No expenses',
      },
    },
    category: {
      uncategorized: 'Uncategorized',
      other: 'Other',
      otherCount: 'Other ({count})',
    },
    trend: {
      title: 'By month',
      caption: '{months}, {currency} per month',
      income: 'Income',
      expense: 'Expenses',
      net: 'Net',
      label: 'Income, expenses and net by month, {currency}: {months}',
      note: 'Totals include planned payments up to {date}.',
    },
    states: {
      loading: 'Loading the overview',
      empty: {
        title: 'No income or expenses',
        text: 'Nothing came in or went out in {range}. Transfers between accounts and opening balances are not counted in the overview.',
      },
      expired: {
        title: 'Your session has expired',
        text: 'The overview cannot be loaded without signing in.',
        action: 'Back to start',
      },
      failed: {
        title: 'The overview could not be loaded',
        text: 'Try again. If that does not help, try again in a moment.',
        action: 'Try again',
      },
    },
    list: {
      title: {
        income: 'Income categories',
        expense: 'Expense categories',
      },
      caption: {
        income: '{period}, {currency}, share of income',
        expense: '{period}, {currency}, share of expenses and of income',
        expenseOnly: '{period}, {currency}, share of expenses',
      },
      shareOfIncome: '{share} of income',
      shareOfExpense: '{share} of expenses',
    },
  },
} as const satisfies Dictionary<typeof cs>
