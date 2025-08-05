import { backend } from "../../shared/backendClient.js";

export async function predict({ message, history, courseData, gradeDistribution }) {
  const { reply } = await backend.post("/predict", { message, history, courseData, gradeDistribution });
  return { reply };
}
