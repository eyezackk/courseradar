import { h } from "../../shared/dom.js";
import { icon } from "./icon.js";

// Top tab bar. tabs: [{ id, label, icon }]. Calls onSelect(id) when a tab is clicked.
export function Navbar({ tabs, initial, onSelect }) {
  const buttons = new Map(
    tabs.map((tab) => [
      tab.id,
      h(
        "button",
        { class: "nav-tab", dataset: { page: tab.id }, onclick: () => onSelect(tab.id) },
        icon(tab.icon),
        h("span", null, tab.label),
      ),
    ]),
  );

  function setActive(id) {
    for (const [key, button] of buttons) button.classList.toggle("active", key === id);
  }
  setActive(initial);

  return { el: h("nav", { class: "navbar" }, h("div", { class: "nav-tabs" }, [...buttons.values()])), setActive };
}
