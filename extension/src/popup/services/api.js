import { ACTIONS } from "../../shared/constants.js";

// Promise wrapper around chrome.runtime.sendMessage. Every call resolves to the
// background worker's response: { success, data } / { reply } or { error }.
function send(message) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) return reject(new Error(chrome.runtime.lastError.message));
      resolve(response);
    });
  });
}

export const api = {
  analyze: () => send({ action: ACTIONS.ANALYZE }),
  fetchGrades: (institute, courseCode) => send({ action: ACTIONS.FETCH_GRADES, institute, courseCode }),
  predict: (payload) => send({ action: ACTIONS.PREDICT, ...payload }),
  // Fire and forget: the popup doesn't need to wait for the badges to appear.
  renderBadges: (data) => chrome.runtime.sendMessage({ action: ACTIONS.RENDER_BADGES, data }),
};
