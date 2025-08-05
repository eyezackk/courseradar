import { h, svgEl } from "../shared/dom.js";

const GREEN = "#77dd44";

function LegendItem(swatch, label) {
  return h("div", { class: "legend-item" }, swatch, h("span", { class: "legend-label" }, label));
}

const arrowSwatch = () =>
  svgEl(
    "svg",
    { width: 14, height: 14, viewBox: "0 0 14 14" },
    svgEl("line", { x1: 2, y1: 2, x2: 12, y2: 12, stroke: GREEN, "stroke-width": 2, "marker-end": "url(#legend-arrow)" }),
    svgEl(
      "defs",
      null,
      svgEl(
        "marker",
        { id: "legend-arrow", markerWidth: 6, markerHeight: 5, refX: 6, refY: 2.5, orient: "auto" },
        svgEl("polygon", { points: "0 0,6 2.5,0 5", fill: GREEN }),
      ),
    ),
  );

// Key under the graph: current course / prerequisite / dependency arrow.
export function Legend() {
  return h(
    "div",
    { class: "legend" },
    LegendItem(h("div", { class: "legend-swatch", style: { background: GREEN } }), h("strong", null, "Current course")),
    LegendItem(h("div", { class: "legend-swatch", style: { background: "#0f1a0a", border: `1.5px solid ${GREEN}` } }), "Prerequisite"),
    LegendItem(arrowSwatch(), "Depends on"),
  );
}
