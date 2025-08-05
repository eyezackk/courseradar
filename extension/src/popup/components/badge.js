import { h } from "../../shared/dom.js";

// Small coloured label, e.g. the university.
export function UniversityBadge(university = "") {
  return h("span", { class: `badge ${university.toLowerCase()}` }, university);
}
