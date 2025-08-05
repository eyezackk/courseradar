import assert from "node:assert/strict";
import { test } from "node:test";
import { detectCourse } from "../src/shared/courseRoute.js";

test("recognises a UiO course page", () => {
  assert.deepEqual(detectCourse("https://www.uio.no/studier/emner/matnat/ifi/IN5290/"), {
    university: "UiO",
    courseCode: "IN5290",
  });
});

test("recognises an NTNU course page", () => {
  assert.deepEqual(detectCourse("https://www.ntnu.no/studier/emner/TDT4120"), {
    university: "NTNU",
    courseCode: "TDT4120",
  });
});

test("ignores other sites and junk", () => {
  assert.equal(detectCourse("https://example.com/studier/emner/IN1000"), null);
  assert.equal(detectCourse("not a url"), null);
});
