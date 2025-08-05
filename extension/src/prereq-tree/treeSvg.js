import { svgEl } from "../shared/dom.js";
import { NODE_H, NODE_W } from "./layout.js";

const GREEN = "#77dd44";

function Defs() {
  return svgEl(
    "defs",
    null,
    svgEl(
      "marker",
      { id: "arrowhead", markerWidth: 10, markerHeight: 7, refX: 10, refY: 3.5, orient: "auto" },
      svgEl("polygon", { points: "0 0, 10 3.5, 0 7", fill: GREEN }),
    ),
    svgEl(
      "filter",
      { id: "glow" },
      svgEl("feDropShadow", { dx: 0, dy: 0, stdDeviation: 3, "flood-color": GREEN, "flood-opacity": 0.3 }),
    ),
  );
}

// A curved arrow from a prerequisite (above) down to the course that needs it.
function Edge(from, to) {
  const x1 = from.cx;
  const y1 = from.y + NODE_H + 2;
  const x2 = to.cx;
  const y2 = to.y - 4;
  const midY = (y1 + y2) / 2;
  return svgEl("path", {
    d: `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`,
    fill: "none",
    stroke: GREEN,
    "stroke-width": 2,
    "marker-end": "url(#arrowhead)",
    opacity: 0.4,
  });
}

function Node(code, name, pos, isCurrent) {
  return svgEl(
    "g",
    { class: "node-group" },
    svgEl("title", null, name ? `${code} — ${name}` : code),
    svgEl("rect", {
      x: pos.x,
      y: pos.y,
      width: NODE_W,
      height: NODE_H,
      rx: 8,
      fill: isCurrent ? GREEN : "#0f1a0a",
      stroke: isCurrent ? "#88ee55" : GREEN,
      "stroke-width": 2,
      filter: isCurrent ? "url(#glow)" : null,
    }),
    svgEl(
      "text",
      {
        x: pos.cx,
        y: pos.cy + 1,
        "text-anchor": "middle",
        "dominant-baseline": "middle",
        fill: isCurrent ? "#000" : "#a3e77a",
        "font-size": 13,
        "font-weight": isCurrent ? 700 : 600,
        "font-family": "-apple-system, BlinkMacSystemFont, sans-serif",
      },
      code,
    ),
  );
}

// The dependency graph as an SVG element.
export function TreeSvg({ currentCode, edges, names, layout }) {
  const { positions, width, height } = layout;

  return svgEl(
    "svg",
    { viewBox: `0 0 ${width} ${height}`, width, style: { maxWidth: "100%", height: "auto" } },
    Defs(),
    edges.filter((e) => positions.has(e.from) && positions.has(e.to)).map((e) => Edge(positions.get(e.from), positions.get(e.to))),
    [...positions].map(([code, pos]) => Node(code, names.get(code), pos, code === currentCode)),
  );
}
