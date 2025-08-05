import assert from "node:assert/strict";
import { test } from "node:test";
import { computeDifficulty, passRate, sortGradeEntries, summariseGrades } from "../src/shared/grades.js";

const entry = (year, semester, distribution) => ({
  Semester: semester,
  "Årstall": year,
  Karakterskala: "A-F",
  Antall_kandidater_totalt: Object.values(distribution).reduce((a, n) => a + n, 0),
  Karakterfordeling: Object.fromEntries(Object.entries(distribution).map(([g, n]) => [g, { Alle: n }])),
});

test("sortGradeEntries puts the newest semester first, autumn before spring", () => {
  const sorted = sortGradeEntries([
    entry(2023, "Vår", { A: 1 }),
    entry(2024, "Vår", { A: 1 }),
    entry(2024, "Høst", { A: 1 }),
  ]);
  assert.deepEqual(sorted.map((e) => `${e["Årstall"]} ${e.Semester}`), ["2024 Høst", "2024 Vår", "2023 Vår"]);
});

test("passRate counts F and 'Ikke bestått' as failures", () => {
  assert.equal(passRate(entry(2024, "Høst", { A: 6, F: 4 })), 60);
  assert.equal(passRate(entry(2024, "Høst", { "Bestått": 9, "Ikke bestått": 1 })), 90);
});

test("computeDifficulty: strong grades and no fails is easy", () => {
  const result = computeDifficulty([entry(2024, "Høst", { A: 80, B: 20 })]);
  assert.equal(result.level, 1);
  assert.equal(result.label, "Easy");
  assert.equal(result.passRate, 100);
});

test("computeDifficulty: lots of fails and low grades is very hard", () => {
  const result = computeDifficulty([entry(2024, "Høst", { C: 10, D: 20, E: 20, F: 50 })]);
  assert.equal(result.level, 5);
});

test("computeDifficulty only uses the three most recent semesters", () => {
  const recent = [2024, 2023, 2022].map((y) => entry(y, "Høst", { A: 100 }));
  const ancient = entry(2010, "Høst", { F: 100 });
  assert.equal(computeDifficulty([...recent, ancient]).level, 1);
});

test("computeDifficulty with no data reports level 0", () => {
  assert.equal(computeDifficulty([]).level, 0);
  assert.equal(computeDifficulty(undefined).level, 0);
});

test("summariseGrades mentions recent semesters and handles empty input", () => {
  const text = summariseGrades([entry(2024, "Høst", { A: 5, B: 5 })]);
  assert.match(text, /Autumn 2024 \(10 students\)/);
  assert.match(text, /A: 5 \(50%\)/);
  assert.equal(summariseGrades([]), "No grade distribution data available.");
});
