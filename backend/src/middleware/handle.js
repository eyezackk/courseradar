import { HttpError } from "../utils/httpError.js";

// Wraps an async route handler. Expected failures (HttpError) are sent as-is;
// anything unexpected is logged and answered with a generic message so internals don't leak.
export function handle(fallbackMessage, handler, fallbackStatus = 500) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof HttpError) {
        return res.status(err.status).json({ error: err.message });
      }
      console.error(`${fallbackMessage}:`, err.message || err);
      res.status(fallbackStatus).json({ error: fallbackMessage });
    }
  };
}
