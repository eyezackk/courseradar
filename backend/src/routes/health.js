import { Router } from "express";
import { providers } from "../services/llm/index.js";

export const healthRoutes = Router().get("/health", (req, res) => {
  res.json({
    status: "ok",
    providers: providers.map((provider) => provider.name),
    timestamp: new Date().toISOString(),
  });
});
