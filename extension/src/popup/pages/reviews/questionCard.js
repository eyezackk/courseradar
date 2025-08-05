import { h } from "../../../shared/dom.js";
import { percent } from "../../../shared/grades.js";
import { translateAnswer, translateQuestion } from "../../../shared/translations.js";

function AnswerRow(answer, total, maxCount) {
  const label = translateAnswer(answer.answer);
  const share = percent(answer.count, total).toFixed(0);

  return h(
    "div",
    { class: "review-row", title: `${label}: ${answer.count} responses (${share}%)` },
    h("span", { class: "review-answer" }, label),
    h("div", { class: "review-bar-track" }, h("div", { class: "review-bar-fill", style: { width: `${percent(answer.count, maxCount)}%` } })),
    h("span", { class: "review-count" }, `${answer.count} `, h("span", { class: "review-pct" }, `(${share}%)`)),
  );
}

// One evaluation question with a horizontal bar per answer.
export function QuestionCard(question) {
  const maxCount = Math.max(1, ...question.answers.map((answer) => answer.count));

  return h(
    "div",
    { class: "review-card" },
    h("h4", { class: "review-question" }, translateQuestion(question.question)),
    h("div", { class: "review-bars" }, question.answers.map((answer) => AnswerRow(answer, question.answersTotal, maxCount))),
    h("span", { class: "review-total" }, `${question.answersTotal} responses`),
  );
}
