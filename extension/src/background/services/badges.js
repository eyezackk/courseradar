// Draws badges on a tab. Works even if the tab was open before the extension loaded,
// because it injects the badge script and styles itself instead of relying on the manifest.

export async function renderBadgesOnTab(tabId, data) {
  await chrome.scripting.insertCSS({ target: { tabId }, files: ["src/content/badges.css"] });
  await chrome.scripting.executeScript({ target: { tabId }, files: ["src/content/badges.js"] });
  await chrome.scripting.executeScript({
    target: { tabId },
    func: (badgeData) => window.CourseRadar.badges.render(badgeData),
    args: [data],
  });
}
