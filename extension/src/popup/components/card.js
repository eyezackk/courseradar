import { h } from "../../shared/dom.js";
import { icon } from "./icon.js";

// A titled panel. Expandable cards collapse their body when the header is clicked;
// static cards always show it.
export function Card({ iconName, title, body, expandable = true, expanded = false, className = "" }) {
  const header = h(
    "div",
    { class: "card-header" },
    h("div", { class: "card-header-left" }, icon(iconName, "card-icon"), h("h3", null, title)),
    expandable && icon("chevronDown", "chevron"),
  );

  const card = h(
    "div",
    {
      class: `card ${expandable ? "expandable" : "card--static"} ${className}`.trim(),
      dataset: expandable ? { expanded: String(expanded) } : {},
    },
    header,
    h("div", { class: expandable ? "card-body" : "card-content" }, body),
  );

  if (expandable) {
    header.addEventListener("click", () => {
      card.dataset.expanded = card.dataset.expanded === "true" ? "false" : "true";
    });
  }
  return card;
}
