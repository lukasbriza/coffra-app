import type { Period } from '@lukasbriza/coffra-logic'
import type { ReactNode } from 'react'

/**
 * Props of {@link StateScreen}.
 *
 * @property period - the period the screen shows; read from the URL when the server cannot say (`loading.tsx`, `error.tsx`)
 * @property caption - the line under the title; none for a screen that has no window to name
 * @property controls - controls that stand before the period control: the skeleton of the currency switch while it loads
 * @property busy - whether the screen waits for its data, announced as `aria-busy`
 * @property children - what stands in the band under the header: a notice or a skeleton
 * @property content - what stands on the page below the band
 */
export type StateScreenProps = {
  period?: Period | undefined
  caption?: string | undefined
  controls?: ReactNode
  busy?: boolean | undefined
  children: ReactNode
  content?: ReactNode
}
