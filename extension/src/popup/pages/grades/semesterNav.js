import { h } from "../../../shared/dom.js";
import { icon } from "../../components/icon.js";

// "< Autumn 2025 >" selector. The page decides what the arrows do.
export function SemesterNav({ onPrev, onNext }) {
  const label = h("span", { class: "sem-label", id: "semester-label" });
  const prev = h("button", { class: "sem-arrow", id: "semester-prev", onclick: onPrev }, icon("chevronLeft"));
  const next = h("button", { class: "sem-arrow", id: "semester-next", onclick: onNext }, icon("chevronRight"));

  return {
    el: h("div", { class: "semester-selector" }, prev, label, next),
    update({ text, hasOlder, hasNewer }) {
      label.textContent = text;
      prev.classList.toggle("disabled", !hasOlder);
      next.classList.toggle("disabled", !hasNewer);
    },
  };
}
