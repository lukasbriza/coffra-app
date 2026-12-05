'use client'

import { PageContent } from '@/layout/page-frame'

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export const ErrorPage = ({ error, reset }: ErrorPageProps) => (
  <PageContent>
    <h1>Something went wrong</h1>
    <p>{error.message}</p>
    <button type="button" onClick={reset}>
      Try again
    </button>
  </PageContent>
)
