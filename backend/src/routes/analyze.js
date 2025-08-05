import { Router } from "express";
import { handle } from "../middleware/handle.js";
import { analyzeCoursePage } from "../services/courses/analyzer.js";

export const analyzeRoutes = Router().post(
  "/analyze",
  handle("Failed to analyze course page", async (req, res) => {
    res.json(await analyzeCoursePage(req.body));
  }),
);
