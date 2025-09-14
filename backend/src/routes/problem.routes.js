import { Router } from "express";
import { getRecentSubmissions } from "../controllers/problem.controllers.js";

const problemRouter = Router();

// GET /api/leetcode/recent/:username?limit=20
problemRouter.route("/recent/:username").get(getRecentSubmissions);

export default problemRouter;
