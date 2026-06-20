import express from "express";
import * as leadController from "../../controllers/admin/leadController.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// @route   GET /api/admin/leads
// @desc    Get all leads
// @access  Private (Admin Only)
router.get("/", auth, leadController.getLeads);

// @route   PUT /api/admin/leads/:id/status
// @desc    Update lead status
// @access  Private (Admin Only)
router.put("/:id/status", auth, leadController.updateLeadStatus);

// @route   DELETE /api/admin/leads/:id
// @desc    Delete a lead permanently
// @access  Private (Admin Only)
router.delete("/:id", auth, leadController.deleteLead);

export default router;
