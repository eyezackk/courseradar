// Works out which university and course a page URL belongs to.
// Returns null for pages we don't support.
export function detectCourse(urlString) {
  let url;
  try {
    url = new URL(urlString);
  } catch {
    return null;
  }

  if (url.hostname.endsWith("uio.no")) {
    // /studier/emner/matnat/ifi/IN1010/
    const match = url.pathname.match(/\/studier\/emner\/[^/]+\/[^/]+\/([A-Z]+\d+)/i);
    return { university: "UiO", courseCode: match ? match[1].toUpperCase() : "" };
  }

  if (url.hostname.endsWith("ntnu.no")) {
    // /studier/emner/TDT4120 or /web/studier/emner/-/course_details/TDT4120
    const match = url.pathname.match(/([A-Z]+\d+)/i);
    return { university: "NTNU", courseCode: match ? match[1].toUpperCase() : "" };
  }

  return null;
}
