// Runs on every course page. Asks the background worker for difficulty numbers
// and draws the badges without the popup ever being opened.
// (Content scripts can't import modules, so the action name is repeated from shared/constants.js.)
chrome.runtime.sendMessage({ action: "getBadgeData" }, (data) => {
  if (chrome.runtime.lastError || !data || data.error) return;
  window.CourseRadar.badges.render(data);
});
