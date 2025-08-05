import { config } from "../../config.js";
import { buildPrereqPrompt } from "../../prompts/prereqs.js";
import { complete, parseJsonLoose } from "../llm/index.js";
import { fetchCoursePageContent } from "./pageFetcher.js";

async function extractRequiredPrereqs(pageContent, university, courseCode) {
  try {
    const text = await complete(buildPrereqPrompt({ pageContent, university, courseCode }));
    return parseJsonLoose(text)?.required || [];
  } catch (err) {
    console.error(`Failed to extract prereqs for ${courseCode}:`, err.message);
    return [];
  }
}

// Recursively resolves a course's required prerequisites, one level per LLM call.
async function buildSubtree(university, courseCode, visited, depth) {
  if (visited.has(courseCode) || depth > config.prereqs.maxDepth) {
    return { code: courseCode, prereqs: [] };
  }
  visited.add(courseCode);

  const pageContent = await fetchCoursePageContent(university, courseCode);
  if (!pageContent) return { code: courseCode, prereqs: [] };

  const required = await extractRequiredPrereqs(pageContent, university, courseCode);
  const children = await Promise.all(
    required.map((prereq) => buildSubtree(university, prereq.code, visited, depth + 1)),
  );

  return {
    code: courseCode,
    prereqs: required.map((prereq, i) => ({
      code: prereq.code,
      name: prereq.name,
      children: children[i]?.prereqs || [],
    })),
  };
}

// Full tree below a course, starting from the prerequisites we already know about.
export function buildPrereqTree(university, courseCode, immediatePrereqs = []) {
  const visited = new Set([courseCode]);
  return Promise.all(
    immediatePrereqs.map(async (prereq) => {
      const subtree = await buildSubtree(university, prereq.code, visited, 0);
      return { code: prereq.code, name: prereq.name, children: subtree.prereqs };
    }),
  );
}
