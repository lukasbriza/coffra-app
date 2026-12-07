import type { PropsWithChildren } from 'react'

/**
 * Props of {@link PageBand} and {@link PageContent}.
 *
 * @property busy - whether the part waits for its data, announced as `aria-busy`
 * @property stale - whether the part shows data that are being replaced; they dim until the new ones arrive
 */
export type PagePartProps = PropsWithChildren<{ busy?: boolean | undefined; stale?: boolean | undefined }>

/**
 * Props of {@link PageBand}.
 *
 * @property fill - whether the band takes the whole height of the screen: a screen with nothing below it
 */
export type PageBandProps = PagePartProps & { fill?: boolean | undefined }
