import type { PropsWithChildren } from 'react'

/**
 * Props of {@link PageBand} and {@link PageContent}.
 *
 * @property busy - whether the part shows data that are being replaced, announced as `aria-busy`
 */
export type PagePartProps = PropsWithChildren<{ busy?: boolean | undefined }>
