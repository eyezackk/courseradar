// An error that carries the HTTP status the client should see.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
