import { h } from "../../../shared/dom.js";
import { UniversityBadge } from "../../components/badge.js";
import { DifficultyPills } from "../../components/difficultyPills.js";

// Header card: university, difficulty, course name and summary.
export function CourseHero() {
  const difficulty = DifficultyPills();
  const top = h("div", { class: "course-hero-top" });
  const title = h("h2", { class: "course-title" });
  const summary = h("p", { class: "course-desc" });

  return {
    el: h("div", { class: "course-hero" }, top, title, summary),
    setDifficulty: difficulty.update,
    update(data) {
      top.replaceChildren(UniversityBadge(data.university), difficulty.el);
      title.textContent = data.courseName || "Unknown Course";
      summary.textContent = data.summary || "No summary available.";
    },
  };
}
