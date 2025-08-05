import { buildAnalyzePrompt } from "../../prompts/analyze.js";
import { HttpError } from "../../utils/httpError.js";
import { complete, parseJsonLoose } from "../llm/index.js";

const MIN_PAGE_LENGTH = 50;

// Summarise a course page into structured JSON (name, prerequisites, topics, ...).
export async function analyzeCoursePage({ url, pageContent, university }) {
  if (!pageContent || pageContent.trim().length < MIN_PAGE_LENGTH) {
    throw new HttpError(400, "Insufficient page content. Make sure you are on a course page.");
  }

  const text = await complete(buildAnalyzePrompt({ url, university, pageContent }));
  const analysis = parseJsonLoose(text);
  if (!analysis) throw new HttpError(500, "Failed to parse AI response");

  return { ...analysis, university: university || "Unknown" };
}
