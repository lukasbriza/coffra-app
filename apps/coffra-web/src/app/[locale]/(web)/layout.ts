// The frame loads the signed-in user on every request, so `next build` must not render it ahead. Route segment config
// has to be a literal export in the route file.
export const dynamic = 'force-dynamic'

export { AppFrame as default } from '@/layout/app-frame'
