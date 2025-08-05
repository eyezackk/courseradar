import { Router } from "express";
import { handle } from "../middleware/handle.js";
import { buildPrereqTree } from "../services/courses/prereqTree.js";
import { HttpError } from "../utils/httpError.js";

export const prereqTreeRoutes = Router().post(
  "/prereq-tree",
  handle("Failed to build prerequisite tree", async (req, res) => {
    const { university, courseCode, immediatePrereqs } = req.body;
    if (!courseCode || !university) {
      throw new HttpError(400, "Missing courseCode or university");
    }
    const tree = await buildPrereqTree(university, courseCode, immediatePrereqs);
    res.json({ courseCode, tree });
  }),
);
