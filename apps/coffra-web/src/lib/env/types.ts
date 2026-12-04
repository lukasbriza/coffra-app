/**
 * Server-only configuration of the web app, read from the process environment.
 */
export type ServerEnv = {
  /**
   * Origin of the coffra API (`API_BASE_URL`), e.g. `http://localhost:3000`. The contract paths already start with
   * `/api/`, so it carries no path.
   */
  apiBaseUrl: string
  /**
   * Access token of the development user (`COFFRA_DEV_ACCESS_TOKEN`), or `undefined` when none is set. Never set in
   * production; the session reads it through `getAccessToken`.
   */
  devAccessToken: string | undefined
}
