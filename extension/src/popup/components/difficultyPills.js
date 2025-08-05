import { h } from "../../shared/dom.js";

const LABELS = ["", "Easy", "Moderate", "Intermediate", "Challenging", "Very Hard"];

// Five pills that fill up with difficulty, plus a text label. update(level, label) redraws it.
export function DifficultyPills() {
  const el = h("div", { class: "difficulty-pills", id: "difficulty-display" });

  function update(level, label) {
    const pills = [1, 2, 3, 4, 5].map((i) => {
      const filled = i <= level;
      return h("span", {
        class: [
          "diff-pill",
          filled && "filled",
          filled && level >= 4 && i >= 4 && "high",
          filled && level >= 5 && i >= 5 && "very-high",
        ].filter(Boolean).join(" "),
      });
    });
    el.replaceChildren(...pills, h("span", { class: "diff-label" }, label || LABELS[level] || ""));
  }

  return { el, update };
}
