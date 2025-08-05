import { STORAGE_KEYS } from "../../shared/constants.js";

// Hands the course to the dependency-chain page via storage, then opens it in a new tab.
export function openPrereqTree(courseData, immediatePrereqs) {
  const courseCode =
    courseData.courseCode || courseData.courseName?.match(/^([A-Z]+\d+)/)?.[1] || "";

  chrome.storage.local.set(
    {
      [STORAGE_KEYS.PREREQ_TREE_REQUEST]: {
        courseCode,
        university: courseData.university,
        courseName: courseData.courseName,
        immediatePrereqs,
      },
    },
    () => chrome.tabs.create({ url: chrome.runtime.getURL("src/prereq-tree/prereq-tree.html") }),
  );
}
