import { h, svgEl } from "../../../shared/dom.js";
import { passRate } from "../../../shared/grades.js";

const WIDTH = 356;
const HEIGHT = 60;
const PAD_X = 18; // room so the first/last x-axis labels aren't clipped
const PAD_Y = 4;
const TIP_WIDTH = 70;

function Tooltip() {
  const rect = svgEl("rect", { class: "sparkline-tooltip", x: 0, y: 0, width: TIP_WIDTH, height: 20, rx: 4 });
  const text = svgEl("text", { class: "sparkline-tooltip-text", x: TIP_WIDTH / 2, y: 13, "text-anchor": "middle" });
  const el = svgEl("g", { style: { opacity: "0" } }, rect, text);

  return {
    el,
    showAt(point, label) {
      const x = Math.max(0, Math.min(point.x - TIP_WIDTH / 2, WIDTH - TIP_WIDTH));
      const y = point.y - 28;
      rect.setAttribute("x", x);
      rect.setAttribute("y", y);
      text.setAttribute("x", x + TIP_WIDTH / 2);
      text.setAttribute("y", y + 13);
      text.textContent = label;
      el.style.opacity = "1";
    },
    hide: () => (el.style.opacity = "0"),
  };
}

// Line chart of pass rate per semester. `entries` are newest-first.
export function PassRateChart(entries) {
  const chronological = entries.slice().reverse();
  if (chronological.length < 2) {
    return h("div", { class: "pass-rate-chart", id: "pass-rate-chart" }, h("p", { class: "chart-empty" }, "Not enough data"));
  }

  const rates = chronological.map(passRate);
  const labels = chronological.map((e) => `${e.Semester === "Høst" ? "A" : e.Semester === "Vår" ? "S" : "?"}${String(e["Årstall"]).slice(2)}`);
  const min = Math.max(Math.min(...rates) - 10, 0);
  const range = 100 - min || 1;

  const points = rates.map((rate, i) => ({
    x: PAD_X + (i / (rates.length - 1)) * (WIDTH - PAD_X * 2),
    y: PAD_Y + (1 - (rate - min) / range) * (HEIGHT - PAD_Y * 2),
    rate,
    label: labels[i],
  }));

  const tooltip = Tooltip();
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const svg = svgEl(
    "svg",
    { viewBox: `0 0 ${WIDTH} ${HEIGHT + 20}`, class: "sparkline-svg" },
    svgEl("path", { d: path, fill: "none", stroke: "var(--primary)", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }),
    points.map((p) => [
      // invisible larger circle = easier hover target
      svgEl("circle", {
        class: "sparkline-dot",
        cx: p.x,
        cy: p.y,
        r: 8,
        fill: "transparent",
        onmouseenter: () => tooltip.showAt(p, `${p.label}: ${p.rate.toFixed(0)}%`),
        onmouseleave: tooltip.hide,
      }),
      svgEl("circle", { cx: p.x, cy: p.y, r: 3, fill: "var(--primary)", "pointer-events": "none" }),
      svgEl("text", { x: p.x, y: HEIGHT + 14, "text-anchor": "middle", fill: "var(--foreground-ghost)", "font-size": 9 }, p.label),
    ]),
    tooltip.el,
  );

  return h("div", { class: "pass-rate-chart", id: "pass-rate-chart" }, svg);
}
