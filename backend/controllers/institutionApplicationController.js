//Form Data save

import InstitutionApplication from "../models/institutionApplication.js";

// Submit Institution Application
export const submitInstitutionApplication = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      jobTitle,
      institutionName,
      email,
      message,
    } = req.body;

    // Check required fields
    if (
      !firstName ||
      !lastName ||
      !jobTitle ||
      !institutionName ||
      !email ||
      !message
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Save application in MongoDB
    const newApplication = await InstitutionApplication.create({
      firstName,
      lastName,
      jobTitle,
      institutionName,
      email,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Institution application submitted successfully!",
      application: newApplication,
    });

  } catch (error) {
    console.error("Institution Application Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit institution application.",
    });
  }
};
