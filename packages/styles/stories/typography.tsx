import { fontSize, fontWeight, lineHeight } from '@lukasbriza/coffra-tokens'

import typography from '../src/typography.module.css'

import { variantsDefinition } from './font-variants'
import styles from './typography.stories.module.css'

const sampleText = 'Net for 6 months: +158,842.00 CZK'

/**
 * Renders every typography variant of the design with its size, line height and weight.
 *
 * @returns one sample per variant, from the largest to the smallest
 */
export const TypeScale = () =>
  variantsDefinition.map(({ variant, weight, use }) => (
    <div key={variant} className={styles.sample}>
      <span className={styles.note}>
        {`${variant} · ${fontSize[variant]}/${lineHeight[variant]} px · ${fontWeight[weight]} · ${use}`}
      </span>
      <span className={typography[variant]}>{sampleText}</span>
    </div>
  ))
