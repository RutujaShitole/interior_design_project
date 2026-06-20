import express from "express";
import authController from "../controllers/customer/authController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// @route   POST /api/auth/login // @access  Public
router.post("/login", authController.login);

// @route   GET /api/auth/me // @access  Private
router.get("/me", auth, authController.getMe);

export default router;
