import { svgEl } from "../../shared/dom.js";

// Every icon used in the popup: [strokeWidth, [ [shapeTag, attrs], ... ]]
const ICONS = {
  lightbulb: [1.5, [["path", { d: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" }]]],
  chart: [1.5, [["path", { d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" }]]],
  comments: [1.5, [["path", { d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" }]]],
  chat: [1.5, [["path", { d: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" }]]],
  shield: [1.5, [["path", { d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" }]]],
  tag: [1.5, [["path", { d: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" }]]],
  trend: [1.5, [["path", { d: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" }]]],
  book: [1.5, [["path", { d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" }]]],
  chevronDown: [2, [["polyline", { points: "6 9 12 15 18 9" }]]],
  chevronLeft: [2, [["polyline", { points: "15 18 9 12 15 6" }]]],
  chevronRight: [2, [["polyline", { points: "9 6 15 12 9 18" }]]],
  errorCircle: [2, [
    ["circle", { cx: 12, cy: 12, r: 10 }],
    ["line", { x1: 15, y1: 9, x2: 9, y2: 15 }],
    ["line", { x1: 9, y1: 9, x2: 15, y2: 15 }],
  ]],
  send: [2, [
    ["line", { x1: 22, y1: 2, x2: 11, y2: 13 }],
    ["polygon", { points: "22 2 15 22 11 13 2 9 22 2" }],
  ]],
  externalLink: [2, [
    ["path", { d: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" }],
    ["polyline", { points: "15 3 21 3 21 9" }],
    ["line", { x1: 10, y1: 14, x2: 21, y2: 3 }],
  ]],
};

export function icon(name, className) {
  const [strokeWidth, shapes] = ICONS[name];
  return svgEl(
    "svg",
    { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": strokeWidth, class: className },
    shapes.map(([tag, attrs]) => svgEl(tag, attrs)),
  );
}
