import { config } from "../../config.js";
import { htmlToText } from "../../utils/htmlToText.js";

// UiO course URLs include the faculty/department, which we don't know, so try the common ones.
const UIO_COURSE_PATHS = [
  "matnat/ifi", "matnat/math", "matnat/fys", "matnat/kjemi", "matnat/geo",
  "matnat/its", "matnat/astro", "matnat/biovitenskap", "matnat/farmasi",
  "sv/iss", "sv/psykologi", "sv/okonomi", "sv/statsvitenskap",
  "hf/ifikk", "hf/iln", "hf/imk", "hf/imv",
  "jus", "medisin", "odont", "tf/unik",
];

async function fetchPageText(url) {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(config.prereqs.pageTimeoutMs),
    });
    return response.ok ? htmlToText(await response.text()) : null;
  } catch {
    return null;
  }
}

// Text of a course's official page, or null if we can't find it.
export async function fetchCoursePageContent(university, courseCode) {
  if (university === "NTNU") {
    return fetchPageText(`https://www.ntnu.no/studier/emner/${courseCode}`);
  }
  if (university === "UiO") {
    for (const path of UIO_COURSE_PATHS) {
      const text = await fetchPageText(`https://www.uio.no/studier/emner/${path}/${courseCode}/`);
      if (text) return text;
    }
  }
  return null;
}
