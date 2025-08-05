// Draws the difficulty / prerequisites badges next to the course title.
// Classic script (content scripts can't use ES imports), so it hangs off window.CourseRadar.
(function () {
  "use strict";

  window.CourseRadar = window.CourseRadar || {};

  const TITLE_SELECTORS = {
    "uio.no": ["h1.vrtx-title", "#vrtx-course-content h1", "h1"],
    "ntnu.no": ["h1.course-heading", "#course-details-portlet h1", "h1"],
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function findTitle() {
    const host = Object.keys(TITLE_SELECTORS).find((h) => window.location.hostname.includes(h));
    const selectors = host ? TITLE_SELECTORS[host] : [];
    return selectors.map((s) => document.querySelector(s)).find(Boolean) || null;
  }

  function tipRow(label, value) {
    const row = el("div", "cc-tip-row");
    row.append(el("span", "cc-tip-label", label), el("span", "cc-tip-value", value));
    return row;
  }

  // Hover card. `rows` are DOM nodes placed under the title.
  function tooltip(title, ...rows) {
    const inner = el("div", "cc-tooltip-inner");
    inner.append(title, ...rows);
    const wrapper = el("div", "cc-tooltip");
    wrapper.append(inner);
    return wrapper;
  }

  function difficultyBadge({ difficulty, diffLabel, avgGrade, passRate }) {
    const pills = el("div", "cc-tip-pills");
    for (let i = 1; i <= 5; i++) {
      let cls = "cc-tip-pill";
      if (i <= difficulty) {
        cls += " filled";
        if (difficulty >= 4 && i >= 4) cls += " high";
        if (difficulty >= 5 && i >= 5) cls += " very-high";
      }
      pills.append(el("span", cls));
    }

    const title = el("div", "cc-tip-title");
    title.append(el("span", "", diffLabel), pills);

    const badge = el("span", `cc-badge cc-badge--level-${difficulty}`, diffLabel);
    badge.append(
      tooltip(
        title,
        el("div", "cc-tip-divider"),
        tipRow("Avg Grade", avgGrade || "N/A"),
        tipRow("Pass Rate", passRate != null ? `${passRate}%` : "N/A"),
      ),
    );
    return badge;
  }

  function prereqBadge(count) {
    const badge = el("span", "cc-badge cc-prereq-badge", `${count} prereq${count !== 1 ? "s" : ""}`);
    badge.append(
      tooltip(
        el("div", "cc-tip-title", "Prerequisites"),
        tipRow("Required courses", count),
        el("div", "cc-tip-hint", "Click extension for full dependency tree"),
      ),
    );
    return badge;
  }

  // data: { prereqCount, difficulty (0 = unknown), diffLabel, avgGrade, passRate }
  function render(data) {
    const existing = document.querySelector(".cc-badge-container");
    if (existing) {
      // Badges are already up; the only late arrival is the prerequisite count.
      if (data.prereqCount > 0 && !existing.querySelector(".cc-prereq-badge")) {
        existing.append(prereqBadge(data.prereqCount));
      }
      return;
    }

    const hasDifficulty = data.difficulty > 0;
    const hasPrereqs = data.prereqCount > 0;
    const title = findTitle();
    if (!title || (!hasDifficulty && !hasPrereqs)) return;

    const container = el("span", "cc-badge-container");
    if (hasDifficulty) container.append(difficultyBadge(data));
    if (hasPrereqs) container.append(prereqBadge(data.prereqCount));
    title.append(container);
  }

  window.CourseRadar.badges = { render };
})();
