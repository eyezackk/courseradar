import cors from "cors";

// Only the extension (or non-browser clients with no Origin) may call this server.
// Without this, any website you visit could spend your API credits through localhost.
export const extensionOnlyCors = cors({
  origin: (origin, done) => done(null, !origin || origin.startsWith("chrome-extension://")),
});
