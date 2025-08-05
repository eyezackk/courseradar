import { h } from "../../../shared/dom.js";
import { icon } from "../../components/icon.js";

// Text field + send button. Enter sends; Shift+Enter is ignored (it's a single-line input).
export function ChatInput({ onSend }) {
  const input = h("input", {
    type: "text",
    id: "chat-input",
    class: "chat-input",
    placeholder: "Tell me about your background...",
    autocomplete: "off",
    onkeydown: (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        send();
      }
    },
  });
  const button = h("button", { class: "chat-send-btn", id: "chat-send", onclick: () => send() }, icon("send"));

  function send() {
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    onSend(text);
  }

  return {
    el: h("div", { class: "chat-input-area" }, input, button),
    focus: () => input.focus(),
    setDisabled: (disabled) => (button.disabled = disabled),
  };
}
