import { h } from "../../shared/dom.js";

// One tab's worth of content. The app toggles `.active` to show it.
export function Page(id, ...children) {
  return h("div", { id: `page-${id}`, class: "page" }, ...children);
}

export function Container(...children) {
  return h("div", { class: "container" }, ...children);
}
