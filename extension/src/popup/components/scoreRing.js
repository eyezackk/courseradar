import { h, svgEl } from "../../shared/dom.js";

const RING_PATH = "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831";

// Circular progress ring showing `percent` (0-100).
export function ScoreRing(percent) {
  return h(
    "div",
    { class: "review-score-ring" },
    svgEl(
      "svg",
      { viewBox: "0 0 36 36" },
      svgEl("path", { d: RING_PATH, fill: "none", stroke: "var(--border)", "stroke-width": 3 }),
      svgEl("path", {
        d: RING_PATH,
        fill: "none",
        stroke: "var(--success)",
        "stroke-width": 3,
        "stroke-dasharray": `${percent}, 100`,
        "stroke-linecap": "round",
      }),
    ),
    h("span", { class: "ring-value" }, `${percent}%`),
  );
}
