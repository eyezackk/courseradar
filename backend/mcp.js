import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { analyzeCoursePage } from "./src/services/courses/analyzer.js";
import { fetchCoursePageContent } from "./src/services/courses/pageFetcher.js";
import { buildPrereqTree } from "./src/services/courses/prereqTree.js";
import { providers } from "./src/services/llm/index.js";
import { getCourseGrades } from "./src/services/grades/karakterweb.js";

const university = z.enum(["UiO", "NTNU"]).describe("University the course belongs to");
const courseCode = z.string().regex(/^[A-Za-z0-9-]{2,12}$/).describe("Course code, e.g. IN5290");

const asText = (data) => ({ content: [{ type: "text", text: JSON.stringify(data, null, 2) }] });
const asError = (err) => ({ isError: true, content: [{ type: "text", text: err.message }] });
const tool = (fn) => async (args) => {
  try {
    return asText(await fn(args));
  } catch (err) {
    return asError(err);
  }
};

const needLlm = () => {
  if (providers.length === 0) {
    throw new Error("No LLM provider configured. Set ANTHROPIC_API_KEY or OPENROUTER_API_KEY in backend/.env");
  }
};

const server = new McpServer({ name: "course-radar", version: "1.0.0" });

server.registerTool(
  "get_course_grades",
  {
    description: "Grade distribution, pass rate and average per semester for a course, from Karakterweb.",
    inputSchema: {
      university,
      courseCode,
    },
  },
  tool(({ university, courseCode }) => getCourseGrades(university.toLowerCase(), courseCode.toLowerCase())),
);

server.registerTool(
  "analyze_course",
  {
    description: "Fetch the official course page and summarise it: prerequisites, topics, etc. Needs an LLM key in backend/.env.",
    inputSchema: { university, courseCode },
  },
  tool(async ({ university, courseCode }) => {
    needLlm();
    const pageContent = await fetchCoursePageContent(university, courseCode);
    if (!pageContent) throw new Error(`Could not find a course page for ${courseCode} at ${university}`);
    return analyzeCoursePage({ url: "", pageContent, university });
  }),
);

server.registerTool(
  "get_prerequisite_tree",
  {
    description: "Full chain of required prerequisites below a course. Needs an LLM key in backend/.env.",
    inputSchema: { university, courseCode },
  },
  tool(async ({ university, courseCode }) => {
    needLlm();
    const pageContent = await fetchCoursePageContent(university, courseCode);
    if (!pageContent) throw new Error(`Could not find a course page for ${courseCode} at ${university}`);
    const analysis = await analyzeCoursePage({ url: "", pageContent, university });
    const required = analysis.prerequisites?.required || [];
    return { courseCode, tree: await buildPrereqTree(university, courseCode, required) };
  }),
);

await server.connect(new StdioServerTransport());
