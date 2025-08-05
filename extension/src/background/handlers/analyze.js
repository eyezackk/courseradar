import { backend } from "../../shared/backendClient.js";
import { getActiveCoursePage } from "../services/pageData.js";

export async function analyze() {
  const page = await getActiveCoursePage();
  if (!page) return { error: "not_course_page" };
  if (!page.pageContent) return { error: "Could not extract page content" };

  const analysis = await backend.post("/analyze", {
    url: page.url,
    pageContent: page.pageContent,
    university: page.university,
  });

  // The popup's grades and reviews tabs need these two.
  return {
    success: true,
    data: { ...analysis, courseCode: page.courseCode, university: page.university },
  };
}
