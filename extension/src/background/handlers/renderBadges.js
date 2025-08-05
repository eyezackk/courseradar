import { renderBadgesOnTab } from "../services/badges.js";

// Sent by the popup once it knows the prerequisite count / difficulty.
export async function renderBadges({ data }) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id) await renderBadgesOnTab(tab.id, data);
}
