// Api route


import express from "express";

import {
  submitInstitutionApplication,
} from "../controllers/institutionApplicationController.js";

const router = express.Router();

// Submit Institution Application
router.post("/", submitInstitutionApplication);

export default router;
