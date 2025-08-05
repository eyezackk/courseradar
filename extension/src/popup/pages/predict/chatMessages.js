import { h } from "../../../shared/dom.js";

export const ChatBubble = (role, text) => h("div", { class: `chat-bubble ${role}` }, text);

export const TypingIndicator = () =>
  h("div", { class: "chat-typing" }, h("span", { class: "chat-typing-dot" }), h("span", { class: "chat-typing-dot" }), h("span", { class: "chat-typing-dot" }));
