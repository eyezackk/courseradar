import assert from "node:assert/strict";
import { test } from "node:test";
import { extractBalanced, extractJsonAfter } from "../src/services/grades/flightParser.js";
import { toExtensionShape } from "../src/services/grades/transform.js";
import { parseJsonLoose } from "../src/services/llm/parseJson.js";
import { htmlToText } from "../src/utils/htmlToText.js";

test("extractBalanced handles nesting and braces inside strings", () => {
  const text = 'x {"a":{"b":"}"},"c":[1,2]} trailing';
  assert.equal(extractBalanced(text, text.indexOf("{")), '{"a":{"b":"}"},"c":[1,2]}');
});

test("extractJsonAfter pulls out the value after a marker", () => {
  const payload = '1:["$","div",{"gradeData":{"semesters":[{"year":2024}]},"other":1}]';
  assert.deepEqual(extractJsonAfter(payload, '"gradeData":'), { semesters: [{ year: 2024 }] });
  assert.equal(extractJsonAfter(payload, '"missing":'), null);
});

test("toExtensionShape maps semesters into the format the extension reads", () => {
  const result = toExtensionShape(
    {
      semesters: [
        {
          year: 2025,
          season: "Høst",
          scale: "A-F",
          candidates: { all: 10 },
          distribution: { A: { all: 4 }, F: { all: 6 } },
        },
      ],
    },
    [{ questionId: 0 }],
  );
  assert.deepEqual(result.grades.data[0], {
    Semester: "Høst",
    "Årstall": 2025,
    Karakterskala: "A-F",
    Antall_kandidater_totalt: 10,
    Karakterfordeling: { A: { Alle: 4 }, F: { Alle: 6 } },
  });
  assert.deepEqual(result.evaluations, [{ questionId: 0 }]);
});

test("parseJsonLoose accepts plain, fenced and chatty JSON", () => {
  assert.deepEqual(parseJsonLoose('{"a":1}'), { a: 1 });
  assert.deepEqual(parseJsonLoose('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(parseJsonLoose('Sure! Here you go: {"a":1} Hope that helps.'), { a: 1 });
  assert.equal(parseJsonLoose("no json here"), null);
});

test("htmlToText strips scripts, styles and tags, and caps the length", () => {
  const html = "<style>p{}</style><script>alert(1)</script><p>Hello   <b>world</b></p>";
  assert.equal(htmlToText(html), "Hello world");
  assert.equal(htmlToText("<p>" + "x".repeat(100) + "</p>", 10).length, 10);
});
