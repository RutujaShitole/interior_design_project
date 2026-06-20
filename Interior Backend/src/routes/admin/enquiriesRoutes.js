import express from "express";
import * as enquiryController from "../../controllers/admin/enquiryController.js";
import auth from "../../middleware/auth.js";

const router = express.Router();

// @route   GET /api/admin/enquiries // @desc    Get all enquiries // @access  Private (Admin Only)
router.get("/", auth, enquiryController.getEnquiries);

// @route   PUT /api/admin/enquiries/:id/status // @desc    Update enquiry status // @access  Private (Admin Only)
router.put("/:id/status", auth, enquiryController.updateEnquiryStatus);

// @route   DELETE /api/admin/enquiries/:id // @desc    Delete an enquiry permanently // @access  Private (Admin Only)
router.delete("/:id", auth, enquiryController.deleteEnquiry);

export default router;
