import assert from "node:assert/strict";
import { test } from "node:test";
import { buildLevels, levelLabels } from "../src/prereq-tree/graph.js";
import { layoutLevels } from "../src/prereq-tree/layout.js";

const tree = [
  { code: "IN2140", name: "OS", children: [{ code: "IN1020", name: "Intro", children: [] }] },
  { code: "IN1000", name: "Programming", children: [] },
];

test("deepest prerequisites come first and the current course last", () => {
  const { levels } = buildLevels("IN3230", tree);
  assert.deepEqual(levels.at(-1), ["IN3230"]);
  assert.ok(levels[0].includes("IN1020"));
});

test("edges point from a prerequisite to the course that needs it", () => {
  const { edges } = buildLevels("IN3230", tree);
  assert.deepEqual(edges.find((e) => e.to === "IN2140"), { from: "IN1020", to: "IN2140" });
  assert.ok(edges.some((e) => e.from === "IN2140" && e.to === "IN3230"));
});

test("names are collected for every course in the tree", () => {
  assert.equal(buildLevels("IN3230", tree).names.get("IN1020"), "Intro");
});

test("levelLabels", () => {
  assert.deepEqual(levelLabels(3), ["2 levels deep", "Direct prereq", "Current"]);
});

test("layoutLevels gives every course a position inside the canvas", () => {
  const { levels } = buildLevels("IN3230", tree);
  const { positions, width, height } = layoutLevels(levels);
  assert.equal(positions.size, 4);
  for (const { x, y } of positions.values()) {
    assert.ok(x >= 0 && x <= width && y >= 0 && y <= height);
  }
});
