import type { ShareListProps, ShareListRow } from '../../src/index'

const row = (
  id: string,
  color: ShareListRow['color'],
  name: string,
  amount: string,
  fill: string,
  shares: string,
): ShareListRow => ({ id, color, name, amount, fill, shares })

const uncategorized: ShareListRow = {
  ...row('uncategorized', 'other', 'Bez kategorie', '1 500,00 Kč', '1%', '1,0 % výdajů · 0,5 % příjmů'),
  uncategorized: true,
}

/** The expense side of the design brief: five ranked categories, one in the rest and the row without a category. */
export const expenseList: ShareListProps = {
  title: 'Kategorie výdajů',
  caption: 'za 6 měsíců, CZK, podíl na výdajích a na příjmech',
  emptyText: 'Žádné výdaje',
  rows: [
    row('housing', 1, 'Bydlení', '100 800,00 Kč', '65.8%', '65,8 % výdajů · 32,3 % příjmů'),
    row('food', 2, 'Jídlo', '31 300,00 Kč', '20.4%', '20,4 % výdajů · 10,0 % příjmů'),
    row('transport', 3, 'Doprava', '11 700,00 Kč', '7.6%', '7,6 % výdajů · 3,8 % příjmů'),
    row('fun', 4, 'Zábava', '5 050,00 Kč', '3.3%', '3,3 % výdajů · 1,6 % příjmů'),
    row('subscriptions', 5, 'Předplatná', '1 968,00 Kč', '1.3%', '1,3 % výdajů · 0,6 % příjmů'),
    row('health', 'other', 'Zdraví', '840,00 Kč', '0.5%', '0,5 % výdajů · 0,3 % příjmů'),
    uncategorized,
  ],
}

/** The income side of the design brief: a single category. */
export const incomeList: ShareListProps = {
  title: 'Kategorie příjmů',
  caption: 'za 6 měsíců, CZK, podíl na příjmech',
  emptyText: 'Žádné příjmy',
  rows: [row('salary', 1, 'Mzda', '312 000,00 Kč', '100%', '100,0 % příjmů')],
}

/** A category name of 100 characters, the longest the API takes. */
export const longNameList: ShareListProps = {
  ...expenseList,
  rows: [
    row(
      'long',
      1,
      'Pravidelné platby za bydlení, energie, internet, pojištění domácnosti a drobné opravy v celém domě',
      '100 800,00 Kč',
      '65.8%',
      '65,8 % výdajů · 32,3 % příjmů',
    ),
    ...expenseList.rows.slice(1, 3),
  ],
}

/** The transactions without a category large enough to have a slice of the ring: last in the list, in its colour. */
export const rankedUncategorizedList: ShareListProps = {
  ...expenseList,
  rows: [
    ...expenseList.rows.slice(0, 1),
    ...expenseList.rows.slice(2, 3),
    { ...uncategorized, color: 2, amount: '31 300,00 Kč', fill: '20.4%', shares: '20,4 % výdajů · 10,0 % příjmů' },
  ],
}

/** A currency without income: the shares are of the expenses alone. */
export const noIncomeList: ShareListProps = {
  title: 'Kategorie výdajů',
  caption: 'za 6 měsíců, EUR, podíl na výdajích',
  emptyText: 'Žádné výdaje',
  rows: [row('travel', 1, 'Cestování', '120,00 €', '100%', '100,0 % výdajů')],
}

/** Amounts in hundreds of millions. */
export const largeList: ShareListProps = {
  ...expenseList,
  rows: [
    row('housing', 1, 'Bydlení', '648 250 000,00 Kč', '65.8%', '65,8 % výdajů · 132,3 % příjmů'),
    row('food', 2, 'Jídlo', '201 300 000,00 Kč', '20.4%', '20,4 % výdajů · 41,0 % příjmů'),
  ],
}
