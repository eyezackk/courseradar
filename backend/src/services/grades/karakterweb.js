import { config } from "../../config.js";
import { HttpError } from "../../utils/httpError.js";
import { createTtlCache } from "../../utils/ttlCache.js";
import { extractJsonAfter } from "./flightParser.js";
import { toExtensionShape } from "./transform.js";

const cache = createTtlCache(config.grades.cacheTtlMs);

// Grades and course evaluations for one course, read from the public Karakterweb course page.
export async function getCourseGrades(institute, courseCode) {
  const key = `${institute}/${courseCode}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const upstream = await fetch(`${config.grades.baseUrl}/${institute}/${courseCode}?_rsc=cr`, {
    headers: { rsc: "1", accept: "*/*", "user-agent": "CourseRadar/1.0" },
    signal: AbortSignal.timeout(config.grades.timeoutMs),
  });
  if (!upstream.ok) {
    throw new HttpError(
      upstream.status === 404 ? 404 : 502,
      `Grade source returned ${upstream.status}`,
    );
  }

  const payload = await upstream.text();
  const gradeData = extractJsonAfter(payload, '"gradeData":');
  const questions = extractJsonAfter(payload, '"initialQuestions":') || [];
  if (!gradeData || !Array.isArray(gradeData.semesters)) {
    throw new HttpError(502, "Could not read grade data from source");
  }

  const result = toExtensionShape(gradeData, questions);
  cache.set(key, result);
  return result;
}
