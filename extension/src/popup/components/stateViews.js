import { h } from "../../shared/dom.js";
import { icon } from "./icon.js";

export function Loading({ text, sub }) {
  return h(
    "div",
    { class: "state" },
    h("div", { class: "spinner" }),
    h("p", { class: "loading-text" }, text),
    sub && h("p", { class: "loading-sub" }, sub),
  );
}

// A friendly "nothing here" panel. `message` can be a string or nodes.
export function EmptyState({ iconName, message, action }) {
  const text = h("p", { class: "empty-message" }, message);
  const el = h(
    "div",
    { class: "state" },
    h("div", { class: "empty-state" }, icon(iconName, "empty-svg"), text, action),
  );
  return { el, setMessage: (next) => text.replaceChildren(...[].concat(next)) };
}

export function ErrorCard({ onRetry }) {
  const message = h("p", { class: "error-message" });
  const el = h(
    "div",
    { class: "state" },
    h(
      "div",
      { class: "error-card" },
      icon("errorCircle", "error-svg"),
      message,
      h("button", { class: "btn btn-primary", onclick: onRetry }, "Try Again"),
    ),
  );
  return { el, setMessage: (text) => (message.textContent = text) };
}
