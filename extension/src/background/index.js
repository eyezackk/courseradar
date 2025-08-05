import { ACTIONS } from "../shared/constants.js";
import { analyze } from "./handlers/analyze.js";
import { fetchGrades, getBadgeData } from "./handlers/grades.js";
import { predict } from "./handlers/predict.js";
import { renderBadges } from "./handlers/renderBadges.js";

const handlers = {
  [ACTIONS.ANALYZE]: analyze,
  [ACTIONS.FETCH_GRADES]: fetchGrades,
  [ACTIONS.PREDICT]: predict,
  [ACTIONS.RENDER_BADGES]: renderBadges,
  [ACTIONS.GET_BADGE_DATA]: getBadgeData,
};

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const handler = handlers[message.action];
  if (!handler) return false;

  // Handlers return a response object; any thrown error becomes { error } for the caller.
  handler(message, sender)
    .then(sendResponse)
    .catch((err) => sendResponse({ error: err.message || "Unknown error occurred" }));
  return true; // keep the channel open for the async reply
});
