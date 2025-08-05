import { api } from "./api.js";
import { state } from "../state.js";

// Fetches grades + evaluations once per course and shares the result between tabs.
let pending = null;
let pendingKey = null;

export function loadGrades(course) {
  const key = `${course.university}/${course.courseCode}`;
  if (pending && pendingKey === key) return pending;

  pendingKey = key;
  pending = api
    .fetchGrades(course.university, course.courseCode)
    .then((response) => {
      if (!response || response.error || !response.data) {
        throw new Error(response?.error || "No grade data");
      }
      state.gradesData = response.data;
      return response.data;
    })
    .catch((err) => {
      pending = null; // allow a retry
      throw err;
    });
  return pending;
}

export const gradeEntries = (gradesData) => gradesData?.grades?.data ?? [];
