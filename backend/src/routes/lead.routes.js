import express from "express";

import {
  createLead,
  getAllLeads,
  updateLeadStatus,
} from "../controllers/lead.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// Public Route
router.post("/", createLead);

// Protected Routes
router.get("/", authMiddleware, getAllLeads);

router.patch("/:id/status", authMiddleware, updateLeadStatus);

export default router;