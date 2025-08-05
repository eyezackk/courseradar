import { h } from "../../../shared/dom.js";
import { sortGradeEntries } from "../../../shared/grades.js";
import { Card } from "../../components/card.js";
import { Container } from "../../components/page.js";
import { EmptyState, Loading } from "../../components/stateViews.js";
import { createView } from "../../components/view.js";
import { gradeEntries, loadGrades } from "../../services/gradesStore.js";
import { whenCourse } from "../../state.js";
import { GradeChart, GradeStats } from "./gradeChart.js";
import { PassRateChart } from "./passRateChart.js";
import { SemesterNav } from "./semesterNav.js";

const SEASONS = { "Høst": "Autumn", "Vår": "Spring" };

// Semester selector + bar chart + stats + pass-rate history for one set of entries (newest first).
function GradesContent(entries) {
  let index = 0;
  const chart = h("div");
  const stats = h("div");
  const nav = SemesterNav({ onPrev: () => select(index + 1), onNext: () => select(index - 1) });

  function select(next) {
    if (next < 0 || next >= entries.length) return;
    index = next;
    const entry = entries[index];
    nav.update({
      text: `${SEASONS[entry.Semester] || entry.Semester} ${entry["Årstall"]}`,
      hasOlder: index < entries.length - 1,
      hasNewer: index > 0,
    });
    chart.replaceChildren(GradeChart(entry));
    stats.replaceChildren(GradeStats(entry));
  }
  select(0);

  return h(
    "div",
    { id: "grades-content" },
    nav.el,
    chart,
    stats,
    Card({
      iconName: "trend",
      title: "Pass Rate Over Time",
      expandable: false,
      className: "card--spaced",
      body: PassRateChart(entries),
    }),
  );
}

export function createGradesPage() {
  const loading = Loading({ text: "Loading grade data..." });
  const empty = EmptyState({ iconName: "chart", message: "No grade data available for this course." });
  const content = h("div", { class: "hidden" });
  const view = createView({ loading, empty: empty.el, content });
  let started = false;

  function fail(message) {
    empty.setMessage(message);
    view.show("empty");
  }

  // Loaded lazily the first time the tab is opened.
  async function onShow() {
    if (started) return;
    started = true;

    const course = await whenCourse();
    if (!course?.courseCode) return fail("Could not determine course code. Make sure you're on a course page.");

    try {
      const entries = gradeEntries(await loadGrades(course));
      if (entries.length === 0) return fail("No grade distribution data available for this course.");
      content.replaceChildren(GradesContent(sortGradeEntries(entries)));
      view.show("content");
    } catch {
      fail("No grade data available for this course.");
    }
  }

  return { el: Container(loading, empty.el, content), onShow };
}
