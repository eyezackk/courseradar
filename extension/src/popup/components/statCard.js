import { h } from "../../shared/dom.js";

export function StatCard(value, label) {
  return h(
    "div",
    { class: "stat-card" },
    h("span", { class: "stat-value" }, value),
    h("span", { class: "stat-label" }, label),
  );
}
