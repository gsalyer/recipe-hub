import { STATUS_CODES } from "http";

export class HttpError extends Error {
  readonly redirectURL: string = "/error";
  readonly status: number;

  constructor(status: number, message?: string, redirectURL?: string) {
    super(message);
    if (message === undefined) {
      const message: string = STATUS_CODES[status] ?? "";
      this.message = message;
    }
    if (redirectURL !== undefined) {
      this.redirectURL = redirectURL;
    }
    this.status = status;
  }
}
