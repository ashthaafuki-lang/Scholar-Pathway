
import express from "express";

import {
  getMyProfile,
  uploadProfileImage,
  updateStudentProfile,
} from "../controllers/profileController.js";

import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get logged-in user's profile
router.get("/me", protect, getMyProfile);

// Upload profile image
router.post(
  "/upload-image",
  protect,
  upload.single("profileImage"),
  uploadProfileImage
);

// Update student profile
router.put("/update", protect, updateStudentProfile);

export default router;