/**
 * A request the API refused: it answered, but not with the data. The message names the request and the status, never
 * the token or the body of the answer, so it is safe to log.
 */
export class ApiError extends Error {
  /** The HTTP status the API answered with. */
  readonly status: number

  /**
   * @param request - the request, as `GET /api/dashboard`
   * @param status - the HTTP status of the answer
   */
  constructor(request: string, status: number) {
    super(`${request} answered ${String(status)}`)
    this.name = 'ApiError'
    this.status = status
  }
}
