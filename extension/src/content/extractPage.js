// Run on demand by the background worker (chrome.scripting.executeScript).
// The value of the final expression is what the worker receives.
(function () {
  const { hostname } = window.location;

  // Most specific container first; fall back to the whole body.
  const selectors = hostname.includes("uio.no")
    ? ["#vrtx-course-content", ".vrtx-article-body", "#right-main"]
    : ["#course-details-portlet", ".portlet-body", "main"];

  const container = selectors.map((s) => document.querySelector(s)).find(Boolean);
  const text = (container || document.body).innerText || document.body.innerText;

  return {
    url: window.location.href,
    pageContent: text.replace(/\s+/g, " ").trim().substring(0, 8000),
  };
})();
