import type { RingCardProps } from '../../src/index'

// The paths are what `ringGeometry` draws from the amounts of the design brief to `RING_SIZE`.

/** The expense of the brief: five categories and the rest. */
export const expenseCard: RingCardProps = {
  title: 'Výdaje za 6 měsíců',
  caption: 'podle kategorií, CZK',
  total: '153 158,00 Kč',
  emptyText: 'Žádné výdaje',
  chart: {
    label:
      'Výdaje podle kategorií: Bydlení 65,8 %, Jídlo 20,4 %, Doprava 7,6 %, Zábava 3,3 %, Předplatná 1,3 %, Ostatní 1,5 %',
    centre: { name: 'Bydlení', share: '65,8 %' },
    slices: [
      {
        id: 'housing',
        color: 1,
        d: 'M1,-87.99A88,88,0,1,1,-73.2,48.85L-49.73,33.57A60,60,0,1,0,1,-59.99Z',
        name: 'Bydlení',
        amount: '100 800,00 Kč',
        share: '65,8 %',
      },
      {
        id: 'food',
        color: 2,
        d: 'M-74.29,47.17A88,88,0,0,1,-67.56,-56.39L-46.27,-38.2A60,60,0,0,0,-50.82,31.9Z',
        name: 'Jídlo',
        amount: '31 300,00 Kč',
        share: '20,4 %',
      },
      {
        id: 'transport',
        color: 3,
        d: 'M-66.26,-57.91A88,88,0,0,1,-33.88,-81.21L-23.4,-55.25A60,60,0,0,0,-44.97,-39.72Z',
        name: 'Doprava',
        amount: '11 700,00 Kč',
        share: '7,6 %',
      },
      {
        id: 'fun',
        color: 4,
        d: 'M-32.03,-81.96A88,88,0,0,1,-16.46,-86.45L-11.53,-58.88A60,60,0,0,0,-21.54,-56Z',
        name: 'Zábava',
        amount: '5 050,00 Kč',
        share: '3,3 %',
      },
      {
        id: 'subscriptions',
        color: 5,
        d: 'M-14.49,-86.8A88,88,0,0,1,-9.43,-87.49L-6.75,-59.62A60,60,0,0,0,-9.56,-59.23Z',
        name: 'Předplatná',
        amount: '1 968,00 Kč',
        share: '1,3 %',
      },
      {
        id: 'other',
        color: 'other',
        d: 'M-7.44,-87.69A88,88,0,0,1,-1,-87.99L-1,-59.99A60,60,0,0,0,-4.75,-59.81Z',
        name: 'Ostatní (2)',
        amount: '2 340,00 Kč',
        share: '1,5 %',
      },
    ],
  },
}

/** The path of a ring with a single slice. */
const WHOLE_RING = 'M0,-88A88,88,0,1,1,0,88A88,88,0,1,1,0,-88M0,-60A60,60,0,1,0,0,60A60,60,0,1,0,0,-60Z'

/** The income of the brief: a single category fills the ring. */
export const incomeCard: RingCardProps = {
  title: 'Příjmy za 6 měsíců',
  caption: 'podle kategorií, CZK',
  total: '312 000,00 Kč',
  emptyText: 'Žádné příjmy',
  chart: {
    label: 'Příjmy podle kategorií: Mzda 100 %',
    centre: { name: 'Mzda', share: '100 %' },
    slices: [{ id: 'salary', color: 1, d: WHOLE_RING, name: 'Mzda', amount: '312 000,00 Kč', share: '100,0 %' }],
  },
}

const LONG_NAME = 'Pravidelné platby za bydlení, energie, internet a všechno ostatní kolem domácnosti na venkově'

/** A category name at the limit of its length, in the hole and in the legend. */
export const longNameCard: RingCardProps = {
  ...incomeCard,
  chart: {
    label: `Příjmy podle kategorií: ${LONG_NAME} 100 %`,
    centre: { name: LONG_NAME, share: '100 %' },
    slices: [{ id: 'long', color: 1, d: WHOLE_RING, name: LONG_NAME, amount: '312 000,00 Kč', share: '100,0 %' }],
  },
}

/** Amounts in hundreds of millions. */
export const largeCard: RingCardProps = {
  ...incomeCard,
  title: 'Příjmy za 1 rok',
  total: '987 654 321,00 Kč',
  chart: {
    label: 'Příjmy podle kategorií: Mzda 100 %',
    centre: { name: 'Mzda', share: '100 %' },
    slices: [{ id: 'salary', color: 1, d: WHOLE_RING, name: 'Mzda', amount: '987 654 321,00 Kč', share: '100,0 %' }],
  },
}
