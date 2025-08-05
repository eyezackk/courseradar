import { h } from "../../../shared/dom.js";
import { percent } from "../../../shared/grades.js";
import { ScoreRing } from "../../components/scoreRing.js";

// "Positive rating" card, built from the overall-impression question (answers 4 and 5 count as positive).
export function ReviewSummary(question) {
  const positive = question.answers
    .filter((answer) => answer.answerId >= 3)
    .reduce((sum, answer) => sum + answer.count, 0);
  const score = percent(positive, question.answersTotal).toFixed(0);

  return h(
    "div",
    { class: "review-summary" },
    ScoreRing(score),
    h(
      "div",
      { class: "review-summary-text" },
      h("span", { class: "review-summary-label" }, "Positive Rating"),
      h("span", { class: "review-summary-sub" }, `${question.answersTotal} responses`),
    ),
  );
}
