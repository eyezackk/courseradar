import { h } from "../shared/dom.js";
import { levelLabels } from "./graph.js";

// Every course in the chain with its code, name and how far down the chain it sits.
export function CourseList({ currentCode, currentName, levels, names }) {
  const labels = levelLabels(levels.length);

  return levels.flatMap((level, levelIndex) =>
    level.map((code) => {
      const isCurrent = code === currentCode;
      // The current course's name comes from the analysis ("IN3230 - Communication Systems"), minus the code prefix.
      const name = names.get(code) || (isCurrent ? currentName?.replace(/^[A-Z]+\d+\s*[-–—]\s*/, "") : "");

      return h(
        "div",
        { class: `course-list-item${isCurrent ? " current" : ""}` },
        h("span", { class: "course-code" }, code),
        h("span", { class: "course-name" }, name),
        h("span", { class: "course-level" }, labels[levelIndex]),
      );
    }),
  );
}
