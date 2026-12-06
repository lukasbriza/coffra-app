export default {
  navigation: {
    label: 'Hlavní navigace',
    group: 'Peníze',
    overview: 'Přehled',
    addTransaction: 'Přidat transakci',
  },
  dashboard: {
    title: 'Přehled',
    window: '{range} · {month} včetně plánovaných plateb',
    controls: {
      currency: 'Měna',
      period: 'Období',
    },
    period: {
      '3m': '3 měsíce',
      '6m': '6 měsíců',
      '1y': '1 rok',
    },
    forPeriod: {
      '3m': 'za 3 měsíce',
      '6m': 'za 6 měsíců',
      '1y': 'za 1 rok',
    },
    verdict: {
      positive: 'Vydělali jste víc, než jste utratili',
      negative: 'Utratili jste víc, než jste vydělali',
      zero: 'Utratili jste přesně tolik, kolik jste vydělali',
      net: 'Rozdíl {period}, {range}',
    },
    sum: {
      income: 'Příjmy',
      expense: 'Výdaje',
      investable: 'Lze investovat',
      investableCaption: 'z příjmů {period}',
    },
    ring: {
      title: {
        income: 'Příjmy {period}',
        expense: 'Výdaje {period}',
      },
      caption: 'podle kategorií, {currency}',
      label: {
        income: 'Příjmy podle kategorií: {slices}',
        expense: 'Výdaje podle kategorií: {slices}',
      },
      empty: {
        income: 'Žádné příjmy',
        expense: 'Žádné výdaje',
      },
    },
    category: {
      uncategorized: 'Bez kategorie',
      other: 'Ostatní',
      otherCount: 'Ostatní ({count})',
    },
    trend: {
      title: 'Po měsících',
      caption: '{months}, {currency} za měsíc',
      income: 'Příjmy',
      expense: 'Výdaje',
      net: 'Rozdíl',
      label: 'Příjmy, výdaje a rozdíl po měsících, {currency}: {months}',
      note: 'Součty zahrnují i plánované platby do {date}.',
    },
    list: {
      title: {
        income: 'Kategorie příjmů',
        expense: 'Kategorie výdajů',
      },
      caption: {
        income: '{period}, {currency}, podíl na příjmech',
        expense: '{period}, {currency}, podíl na výdajích a na příjmech',
        expenseOnly: '{period}, {currency}, podíl na výdajích',
      },
      shareOfIncome: '{share} příjmů',
      shareOfExpense: '{share} výdajů',
    },
  },
} as const
