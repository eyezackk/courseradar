import { h, replaceChildren } from "../../../shared/dom.js";
import { computeDifficulty } from "../../../shared/grades.js";
import { Card } from "../../components/card.js";
import { Container } from "../../components/page.js";
import { EmptyState, ErrorCard, Loading } from "../../components/stateViews.js";
import { createView } from "../../components/view.js";
import { api } from "../../services/api.js";
import { gradeEntries, loadGrades } from "../../services/gradesStore.js";
import { beginAnalysis, finishAnalysis } from "../../state.js";
import { CourseHero } from "./courseHero.js";
import { Prerequisites } from "./prerequisites.js";

function createResults() {
  const hero = CourseHero();
  const prerequisites = h("div", { id: "course-prerequisites" });
  const topics = h("div", { class: "topic-tags" });
  const recommendation = h("p");

  const el = h(
    "div",
    { class: "state results", id: "results" },
    hero.el,
    h(
      "div",
      { class: "cards" },
      Card({ iconName: "shield", title: "Prerequisites", body: prerequisites }),
      Card({ iconName: "tag", title: "Key Topics", body: topics }),
      Card({ iconName: "lightbulb", title: "Recommendation", body: recommendation }),
    ),
  );

  return {
    el,
    hero,
    update(data) {
      hero.update(data);
      replaceChildren(prerequisites, Prerequisites(data));
      replaceChildren(topics, (data.keyTopics || []).map((topic) => h("span", { class: "topic-tag" }, topic)));
      recommendation.textContent = data.recommendation || "";
      // Open the first card by default.
      el.querySelector(".card.expandable").dataset.expanded = "true";
    },
  };
}

export function createAnalysisPage() {
  const loading = Loading({ text: "Analyzing course page...", sub: "Scanning course data..." });
  const errorCard = ErrorCard({ onRetry: () => load() });
  const notCourse = EmptyState({
    iconName: "book",
    message: ["Navigate to a ", h("strong", null, "UiO"), " or ", h("strong", null, "NTNU"), " course page to get started."],
    action: h("button", { class: "btn btn-primary", id: "recheck-btn", onclick: () => load() }, "Check again"),
  });
  const results = createResults();

  const view = createView({
    loading,
    error: errorCard.el,
    notCourse: notCourse.el,
    results: results.el,
  });

  // Difficulty needs grades, which can fail independently. Either way the page badges still get the prereq count.
  async function showDifficulty(course) {
    const prereqCount = course.prerequisites?.required?.length || 0;
    results.hero.setDifficulty(0, "Loading...");
    try {
      const entries = gradeEntries(await loadGrades(course));
      const difficulty = computeDifficulty(entries);
      results.hero.setDifficulty(difficulty.level, difficulty.level ? difficulty.label : "Grades unavailable");
      api.renderBadges({
        prereqCount,
        difficulty: difficulty.level,
        diffLabel: difficulty.label,
        avgGrade: difficulty.avgGrade,
        passRate: difficulty.level ? difficulty.passRate : null,
      });
    } catch {
      results.hero.setDifficulty(0, "Grades unavailable");
      api.renderBadges({ prereqCount, difficulty: 0, diffLabel: "", avgGrade: "N/A", passRate: null });
    }
  }

  async function load() {
    view.show("loading");
    beginAnalysis();
    try {
      const response = await api.analyze();
      if (response.error === "not_course_page") {
        finishAnalysis(null);
        return view.show("notCourse");
      }
      if (response.error || !response.success || !response.data) {
        throw new Error(response.error || "Unexpected response format");
      }

      finishAnalysis(response.data);
      results.update(response.data);
      view.show("results");
      showDifficulty(response.data);
    } catch (err) {
      finishAnalysis(null);
      errorCard.setMessage(err.message);
      view.show("error");
    }
  }

  return { el: Container(loading, errorCard.el, notCourse.el, results.el), load };
}
