import { RING_VIEW_BOX } from './constants'
import styles from './ring-card.module.css'
import type { RingCardChart } from './ring-card.types'

/** The ring with the largest category in its hole and the legend that names every slice. */
export const RingChart = ({ label, centre, slices }: RingCardChart) => (
  <div className={styles.body}>
    <div className={styles.ring}>
      <svg aria-label={label} className={styles.drawing} role="img" viewBox={RING_VIEW_BOX}>
        {slices.map(({ id, color, d }) => (
          <path key={id} className={styles.slice} d={d} data-color={color} />
        ))}
      </svg>
      <p className={styles.centre}>
        <span className={styles.centreShare}>{centre.share}</span>{' '}
        <span className={styles.centreName}>{centre.name}</span>
      </p>
    </div>
    <ol className={styles.legend}>
      {slices.map(({ id, color, name, amount, share }) => (
        <li key={id} className={styles.row}>
          <span className={styles.key} data-color={color} />
          <span className={styles.name}>{name}</span> <span className={styles.amount}>{amount}</span>{' '}
          <span className={styles.share}>{share}</span>
        </li>
      ))}
    </ol>
  </div>
)
