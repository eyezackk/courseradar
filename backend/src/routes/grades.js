import { Router } from "express";
import { handle } from "../middleware/handle.js";
import { getCourseGrades } from "../services/grades/karakterweb.js";
import { HttpError } from "../utils/httpError.js";

export const gradesRoutes = Router().get(
  "/grades",
  handle(
    "Failed to fetch grade data",
    async (req, res) => {
      const institute = String(req.query.institute || "").toLowerCase();
      const courseCode = String(req.query.courseCode || "").toLowerCase();
      // Strict allow-list: these values end up in an outgoing URL path.
      if (!/^[a-z]{2,12}$/.test(institute) || !/^[a-z0-9]{2,12}$/.test(courseCode)) {
        throw new HttpError(400, "Invalid institute or courseCode");
      }
      res.json(await getCourseGrades(institute, courseCode));
    },
    502,
  ),
);
