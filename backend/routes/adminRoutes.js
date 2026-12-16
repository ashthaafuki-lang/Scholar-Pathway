import express from "express";

import {
  getAdminStats,
  getAllStudents,
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// All routes require Admin authentication
router.use(protect, adminOnly);

// GET /api/admin/stats
router.get("/stats", getAdminStats);

// GET /api/admin/students
router.get("/students", getAllStudents);

export default router;