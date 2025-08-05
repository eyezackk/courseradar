import { Router } from "express";
import { handle } from "../middleware/handle.js";
import { buildPredictPrompt } from "../prompts/predict.js";
import { complete } from "../services/llm/index.js";
import { HttpError } from "../utils/httpError.js";

export const predictRoutes = Router().post(
  "/predict",
  handle("Failed to generate prediction", async (req, res) => {
    if (!req.body.message?.trim()) throw new HttpError(400, "Message is required");
    const reply = await complete(buildPredictPrompt(req.body));
    res.json({ reply: reply.trim() });
  }),
);
