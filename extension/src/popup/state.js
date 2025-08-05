// The little bit of state shared between tabs: which course we're looking at.

export const state = {
  courseData: null, // { courseCode, university, courseName, prerequisites, ... } from the analysis
  gradesData: null, // { grades, evaluations } for that course
};

let resolveCourse;
let coursePromise;

// Call when an analysis starts. Pages that need the course wait on whenCourse().
export function beginAnalysis() {
  state.courseData = null;
  state.gradesData = null;
  coursePromise = new Promise((resolve) => (resolveCourse = resolve));
}

// Call when it finishes. Pass null if the analysis failed.
export function finishAnalysis(courseData) {
  state.courseData = courseData;
  resolveCourse(courseData);
}

export const whenCourse = () => coursePromise;

beginAnalysis();
