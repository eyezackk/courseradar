import { STORAGE_KEYS } from "../shared/constants.js";
import { backend } from "../shared/backendClient.js";
import { replaceChildren } from "../shared/dom.js";
import { CourseList } from "./courseList.js";
import { buildLevels } from "./graph.js";
import { layoutLevels } from "./layout.js";
import { Legend } from "./legend.js";
import { TreeSvg } from "./treeSvg.js";

const $ = (id) => document.getElementById(id);

function showError(message) {
  $("loading-state").hidden = true;
  $("error-state").hidden = false;
  $("error-state").textContent = message;
}

function renderHeader(request) {
  $("page-title").textContent = `Dependency Chain for ${request.courseCode}`;
  $("page-subtitle").textContent = request.courseName || "";
  document.title = `${request.courseCode} Dependencies — CourseRadar`;

  if (request.university) {
    const badge = $("uni-badge");
    badge.textContent = request.university;
    badge.className = `badge ${request.university.toLowerCase()}`;
    badge.hidden = false;
  }
}

function renderTree(request, tree) {
  const { levels, edges, names } = buildLevels(request.courseCode, tree);

  replaceChildren($("tree-svg"), TreeSvg({ currentCode: request.courseCode, edges, names, layout: layoutLevels(levels) }));
  replaceChildren($("legend"), Legend());
  replaceChildren($("course-list"), CourseList({ currentCode: request.courseCode, currentName: request.courseName, levels, names }));

  $("loading-state").hidden = true;
  $("tree-state").hidden = false;
}

async function main() {
  const stored = await chrome.storage.local.get(STORAGE_KEYS.PREREQ_TREE_REQUEST);
  const request = stored[STORAGE_KEYS.PREREQ_TREE_REQUEST];
  if (!request) return showError("No prerequisite data found. Please try again from the extension popup.");

  renderHeader(request);

  try {
    const { tree } = await backend.post("/prereq-tree", {
      university: request.university,
      courseCode: request.courseCode,
      immediatePrereqs: request.immediatePrereqs,
    });
    if (!tree?.length) return showError("No prerequisite tree data returned.");
    renderTree(request, tree);
  } catch (err) {
    showError(`Failed to load: ${err.message}`);
  }
}

main();
