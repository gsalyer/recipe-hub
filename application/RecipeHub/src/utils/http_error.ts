export class HttpError extends Error {
  readonly redirectURL: string;
  readonly status: number;

  // Map static variable names to HTTP status codes
  static readonly STATUS_CODES: Record<string, number> = {
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
  };

  // Map of HTTP status codes to their default messages
  static readonly STATUS_MESG: Record<number, string> = {
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    409: "Conflict",
    500: "Internal Server Error",
  };

  constructor(message: string, redirectURL: string, status: number) {
    super(message);
    this.redirectURL = redirectURL;
    this.status = status;
  }

  getMessage(): string {
    return this.message;
  }

  getRedirectURL(): string {
    return this.redirectURL;
  }

  getStatus(): number {
    return this.status;
  }
}
