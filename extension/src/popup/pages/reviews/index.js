import { h, replaceChildren } from "../../../shared/dom.js";
import { Container } from "../../components/page.js";
import { EmptyState, Loading } from "../../components/stateViews.js";
import { createView } from "../../components/view.js";
import { loadGrades } from "../../services/gradesStore.js";
import { whenCourse } from "../../state.js";
import { QuestionCard } from "./questionCard.js";
import { ReviewSummary } from "./reviewSummary.js";

const OVERALL_IMPRESSION_ID = 0;

const NO_REVIEWS = [
  h("span", { class: "empty-emoji" }, "😢"),
  "No students have posted reviews for this course yet.",
];

export function createReviewsPage() {
  const loading = Loading({ text: "Loading evaluations..." });
  const empty = EmptyState({ iconName: "comments", message: "No evaluation data available for this course." });
  const content = h("div", { class: "hidden", id: "reviews-content" });
  const view = createView({ loading, empty: empty.el, content });
  let started = false;

  function fail(message) {
    empty.setMessage(message);
    view.show("empty");
  }

  function render(evaluations) {
    const overall = evaluations.find((q) => q.questionId === OVERALL_IMPRESSION_ID);
    replaceChildren(
      content,
      overall?.answersTotal > 0 && ReviewSummary(overall),
      evaluations.filter((q) => q.answersTotal > 0).map((q) => QuestionCard(q)),
    );
    view.show("content");
  }

  // Loaded lazily the first time the tab is opened.
  async function onShow() {
    if (started) return;
    started = true;

    const course = await whenCourse();
    if (!course?.courseCode) return fail("Could not determine course code.");

    try {
      const { evaluations } = await loadGrades(course);
      if (!evaluations?.length) return fail(NO_REVIEWS);
      render(evaluations);
    } catch {
      fail("No evaluation data available for this course.");
    }
  }

  return { el: Container(loading, empty.el, content), onShow };
}
