import { detectCourse } from "../../shared/courseRoute.js";

// The course page the user is looking at right now: its text plus which course it is.
// Always reads the live tab, so nothing from an earlier page can leak into the next analysis.
export async function getActiveCoursePage() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url) return null;

  const route = detectCourse(tab.url);
  if (!route) return null;

  const [result] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["src/content/extractPage.js"],
  });

  return { tabId: tab.id, ...route, ...result?.result };
}
