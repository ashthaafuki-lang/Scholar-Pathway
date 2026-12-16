
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

const generateStudentIds = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");

    // Find existing Student IDs
    const existingStudents = await User.find({
      role: "student",
      studentId: { $regex: /^SP2026\d+$/ },
    }).select("studentId");

    // Find the highest existing ID number
    let nextNumber = 1;

    for (const student of existingStudents) {
      const number = Number(student.studentId.slice(6));

      if (number >= nextNumber) {
        nextNumber = number + 1;
      }
    }

    // Find students without Student IDs
    const students = await User.find({
      role: "student",
      $or: [
        { studentId: { $exists: false } },
        { studentId: "" },
        { studentId: null },
      ],
    }).sort({ createdAt: 1 });

    console.log(`Students without IDs: ${students.length}`);

    // Generate IDs one by one
    for (const student of students) {
      const newStudentId = `SP2026${String(nextNumber).padStart(4, "0")}`;

      student.studentId = newStudentId;

      await student.save();

      console.log(`${student.name} -> ${newStudentId}`);

      nextNumber++;
    }

    console.log("Student ID generation completed successfully!");
  } catch (error) {
    console.error("Student ID generation failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

generateStudentIds();
