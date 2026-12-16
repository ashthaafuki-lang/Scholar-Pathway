
import User from "../models/User.js";
import InstitutionApplication from "../models/institutionApplication.js";

// GET ADMIN DASHBOARD STATISTICS
export const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalStudents,
      totalInstitutions,
      totalAdmins,
      totalApplications,
      pendingApplications,
    ] = await Promise.all([
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "institution" }),
      User.countDocuments({ role: "admin" }),
      InstitutionApplication.countDocuments(),
      InstitutionApplication.countDocuments({ status: "pending" }),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalInstitutions,
        totalAdmins,
        totalApplications,
        pendingApplications,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL STUDENTS
export const getAllStudents = async (req, res, next) => {
  try {
    const students = await User.find({ role: "student" })
      .select(
        "name email phone district interests profileImage role createdAt"
      )
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    next(error);
  }
};