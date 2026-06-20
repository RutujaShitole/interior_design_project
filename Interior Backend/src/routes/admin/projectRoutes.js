import express from "express";
import { getProjects, createProject, deleteProject } from "../../controllers/admin/projectController.js";
import { protect } from "../../middleware/auth.js"; // Ensures user is logged in & role is admin

const router = express.Router();

// Public route for portfolio pages
router.get("/", getProjects);

// Admin-protected routes
router.post("/", protect, createProject);
router.delete("/:id", protect, deleteProject);

export default router;
