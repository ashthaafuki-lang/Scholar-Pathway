// Profile Image Upload Controller
// This controller handles the upload of profile images for users. It uses Cloudinary for image storage and updates the user's profile image URL in the database.
// It also includes error handling for cases where no image is provided or the user is not found.

import cloudinary from "../config/cloudinary.js";
import User from "../models/User.js";

// GET MY PROFILE
export const getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(
      req.user._id || req.user.id
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// UPLOAD PROFILE IMAGE
export const uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    const userId = req.user._id || req.user.id;

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "scholar-pathway/profiles",
          resource_type: "image",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.end(req.file.buffer);
    });

    const user = await User.findByIdAndUpdate(
      userId,
      { profileImage: result.secure_url },
      { returnDocument: "after" }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE STUDENT PROFILE
export const updateStudentProfile = async (req, res, next) => {
  try {
    const { name, gender, phone, district } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const allowedGenders = ["Male", "Female", "Other", ""];

    if (
      gender !== undefined &&
      !allowedGenders.includes(gender)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender",
      });
    }

    const updateData = {
      name: name.trim(),
      phone: phone?.trim() || "",
      district: district?.trim() || "",
    };

    if (gender !== undefined) {
      updateData.gender = gender;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id || req.user.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};