import { h } from "../../../shared/dom.js";
import { GRADE_LETTERS, GRADE_POINTS, failedCount, percent } from "../../../shared/grades.js";
import { StatCard } from "../../components/statCard.js";
import { GRADE_COLORS } from "./gradeColors.js";

function Column(grade, count, total, maxCount) {
  const share = percent(count, total).toFixed(0);
  const plural = count !== 1 ? "s" : "";
  return h(
    "div",
    { class: "chart-col" },
    h("div", { class: "tooltip" }, `${grade}: ${count} student${plural} (${share}%)`),
    h("span", { class: "chart-val" }, count),
    h(
      "div",
      { class: "chart-bar-wrap" },
      h("div", {
        class: "chart-bar",
        style: { height: `${percent(count, maxCount)}%`, background: GRADE_COLORS[grade] || "var(--primary)" },
      }),
    ),
    h("span", { class: "chart-label" }, grade),
    h("span", { class: "chart-pct" }, `${share}%`),
  );
}

// One semester's grade distribution as a bar chart.
export function GradeChart(entry) {
  const distribution = entry.Karakterfordeling;
  const total = entry.Antall_kandidater_totalt;
  const maxCount = Math.max(1, ...Object.values(distribution).map((v) => v.Alle));

  return h(
    "div",
    { class: "chart-container" },
    h(
      "div",
      { class: "grade-chart", id: "grade-chart" },
      Object.entries(distribution).map(([grade, value]) => Column(grade, value.Alle, total, maxCount)),
    ),
  );
}

function averageGrade(entry) {
  if (entry.Karakterskala !== "A-F") return "";
  let points = 0;
  let students = 0;
  for (const [grade, value] of Object.entries(entry.Karakterfordeling)) {
    if (GRADE_POINTS[grade] !== undefined) {
      points += GRADE_POINTS[grade] * value.Alle;
      students += value.Alle;
    }
  }
  return students > 0 ? GRADE_LETTERS[Math.min(Math.round(points / students), 5)] : "";
}

// Students / pass rate / average grade for one semester.
export function GradeStats(entry) {
  const total = entry.Antall_kandidater_totalt;
  const passed = total - failedCount(entry.Karakterfordeling);
  const average = averageGrade(entry);

  return h(
    "div",
    { class: "grade-stats", id: "grade-stats" },
    StatCard(total, "Students"),
    StatCard(`${percent(passed, total).toFixed(0)}%`, "Pass Rate"),
    average && StatCard(average, "Avg Grade"),
  );
}
