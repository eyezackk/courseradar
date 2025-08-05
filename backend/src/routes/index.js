import { Router } from "express";
import { analyzeRoutes } from "./analyze.js";
import { gradesRoutes } from "./grades.js";
import { healthRoutes } from "./health.js";
import { predictRoutes } from "./predict.js";
import { prereqTreeRoutes } from "./prereqTree.js";

export const routes = Router().use(
  healthRoutes,
  gradesRoutes,
  analyzeRoutes,
  prereqTreeRoutes,
  predictRoutes,
);
