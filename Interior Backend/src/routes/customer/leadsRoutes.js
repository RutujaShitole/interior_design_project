import express from "express";
import * as leadController from "../../controllers/customer/leadController.js";

const router = express.Router();

// @route   POST /api/customer/leads //Submit a new lead (Get Free Quote) // @access  Public
router.post("/", leadController.createLead);

export default router;
