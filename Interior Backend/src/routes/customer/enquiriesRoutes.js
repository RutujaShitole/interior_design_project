import express from "express";
import * as enquiryController from "../../controllers/customer/enquiryController.js";

const router = express.Router();

// @route   POST /api/customer/enquiries // @desc    Submit a new contact enquiry // @access  Public
router.post("/", enquiryController.createEnquiry);

export default router;
