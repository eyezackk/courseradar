export const BACKEND_URL = "http://localhost:3100";

// Messages sent to the background service worker.
export const ACTIONS = {
  ANALYZE: "analyze",
  FETCH_GRADES: "fetchGrades",
  PREDICT: "predict",
  RENDER_BADGES: "renderBadges",
  GET_BADGE_DATA: "getBadgeData", // also hard-coded in content/autoBadges.js (classic script, no imports)
};

export const STORAGE_KEYS = {
  PREREQ_TREE_REQUEST: "prereqTreeRequest",
};
