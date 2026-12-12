import type { ReactNode } from 'react'

/**
 * Where a skeleton stands, which gives its shapes their tone.
 *
 * - `band` — on the dark band.
 * - `light` — on the light page.
 */
export type SkeletonSurface = 'band' | 'light'

/**
 * Props of {@link Skeleton}.
 *
 * @property surface - where the skeleton stands
 * @property children - a component of the design drawn with placeholder text
 */
export type SkeletonProps = {
  surface: SkeletonSurface
  children: ReactNode
}

/**
 * Props of {@link ShareListSkeleton}.
 *
 * @property rows - how many rows the list draws
 */
export type ShareListSkeletonProps = {
  rows: number
}
