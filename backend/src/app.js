import express from "express";
import { extensionOnlyCors } from "./middleware/cors.js";
import { routes } from "./routes/index.js";

export function createApp() {
  const app = express();
  app.use(extensionOnlyCors);
  app.use(express.json({ limit: "50kb" }));
  app.use(routes);
  return app;
}
