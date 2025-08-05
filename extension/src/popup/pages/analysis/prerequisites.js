import { h } from "../../../shared/dom.js";
import { icon } from "../../components/icon.js";
import { openPrereqTree } from "../../services/prereqTreeLauncher.js";

function RequiredList(required, courseData) {
  const list = h(
    "div",
    { class: "prereq-list" },
    required.map((course) =>
      h(
        "div",
        { class: "prereq-item" },
        h("span", { class: "prereq-code" }, course.code),
        h("span", { class: "prereq-name" }, course.name),
      ),
    ),
  );

  const treeLink = h(
    "a",
    {
      class: "prereq-tree-link",
      href: "#",
      onclick: (event) => {
        event.preventDefault();
        openPrereqTree(courseData, required);
      },
    },
    icon("externalLink"),
    " View full dependency chain",
  );

  return [list, treeLink];
}

// Body of the "Prerequisites" card: required courses (with a link to the full chain) and recommended background.
export function Prerequisites(courseData) {
  const prereqs = courseData.prerequisites;
  const text = (message) => h("p", { class: "prereq-text" }, message);

  // Older responses used a plain string.
  if (typeof prereqs === "string") return text(prereqs || "None listed.");
  if (!prereqs) return text("None listed.");

  const required = prereqs.required || [];
  return [
    required.length > 0 ? RequiredList(required, courseData) : text("No mandatory prerequisites."),
    prereqs.recommended &&
      h(
        "div",
        { class: "prereq-recommended" },
        h("span", { class: "prereq-rec-label" }, "Recommended:"),
        ` ${prereqs.recommended}`,
      ),
  ];
}
