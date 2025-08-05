import { h } from "../../../shared/dom.js";
import { summariseGrades } from "../../../shared/grades.js";
import { api } from "../../services/api.js";
import { gradeEntries } from "../../services/gradesStore.js";
import { state } from "../../state.js";
import { ChatBubble, TypingIndicator } from "./chatMessages.js";
import { ChatInput } from "./chatInput.js";

function greeting() {
  const name = state.courseData?.courseName || "this course";
  return (
    `Hi! I'm your grade predictor for ${name}. I can estimate your likely grade based on your academic background and the historical grade distribution.\n\n` +
    `Tell me about your previous courses and grades -- for example: "I got B in IN1000 and C in MAT1100." The more relevant prerequisites you share, the better my prediction will be.`
  );
}

// Only the fields the prompt needs; keeps requests small.
function courseContext() {
  const c = state.courseData || {};
  return {
    courseName: c.courseName || "",
    university: c.university || "",
    courseCode: c.courseCode || "",
    prerequisites: c.prerequisites || {},
    keyTopics: c.keyTopics || [],
    recommendation: c.recommendation || "",
  };
}

export function createPredictPage() {
  const history = [];
  const messages = h("div", { class: "chat-messages", id: "chat-messages" });
  const input = ChatInput({ onSend: (text) => send(text) });
  let started = false;
  let pending = false;

  function addMessage(role, text, { remember = true } = {}) {
    messages.append(ChatBubble(role, text));
    messages.scrollTop = messages.scrollHeight;
    if (remember) history.push({ role, content: text });
  }

  async function send(text) {
    if (pending) return;
    pending = true;
    input.setDisabled(true);

    const previous = history.slice(); // what the model has seen before this message
    addMessage("user", text);
    const typing = TypingIndicator();
    messages.append(typing);
    messages.scrollTop = messages.scrollHeight;

    try {
      const response = await api.predict({
        message: text,
        history: previous,
        courseData: courseContext(),
        gradeDistribution: summariseGrades(gradeEntries(state.gradesData)),
      });
      typing.remove();
      if (!response || response.error) {
        addMessage("assistant", `Sorry, I encountered an error: ${response?.error || "Something went wrong"}`, { remember: false });
      } else {
        addMessage("assistant", response.reply || "I'm not sure how to respond to that.");
      }
    } catch (err) {
      typing.remove();
      addMessage("assistant", `Sorry, I encountered an error: ${err.message}`, { remember: false });
    } finally {
      pending = false;
      input.setDisabled(false);
      input.focus();
    }
  }

  // Greets the student the first time the tab is opened.
  function onShow() {
    if (started) return;
    started = true;
    addMessage("assistant", greeting());
    input.focus();
  }

  return { el: h("div", { class: "chat-container" }, messages, input.el), onShow };
}
