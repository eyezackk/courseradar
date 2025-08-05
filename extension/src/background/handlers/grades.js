import { backend } from "../../shared/backendClient.js";
import { computeDifficulty } from "../../shared/grades.js";
import { detectCourse } from "../../shared/courseRoute.js";

export async function fetchGrades({ institute, courseCode }) {
  return { success: true, data: await backend.get("/grades", { institute, courseCode }) };
}

// Asked by the content script on every course page: difficulty numbers for the title badge.
// Returns null when there's nothing worth showing.
export async function getBadgeData(message, sender) {
  const route = sender.tab?.url && detectCourse(sender.tab.url);
  if (!route?.courseCode) return null;

  const grades = await backend.get("/grades", {
    institute: route.university,
    courseCode: route.courseCode,
  });
  const difficulty = computeDifficulty(grades.grades?.data);
  if (difficulty.level === 0) return null;

  return {
    prereqCount: 0,
    difficulty: difficulty.level,
    diffLabel: difficulty.label,
    avgGrade: difficulty.avgGrade,
    passRate: difficulty.passRate,
  };
}
