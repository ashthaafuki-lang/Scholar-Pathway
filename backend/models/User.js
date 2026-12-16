import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    // Unique Student ID
    studentId: {
      type: String,
      unique: true,
      sparse: true,
    },

    // Personal Details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other", ""],
      default: "",
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
    },

    district: {
      type: String,
      default: "",
    },

    // Account Details
    password: {
      type: String,
      required: true,
      select: true,
    },

    role: {
      type: String,
      enum: ["student", "institution", "admin"],
      default: "student",
    },

    interests: {
      type: [String],
      default: [],
    },

    // Cloudinary Profile Image URL
    profileImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Generate Student ID automatically
userSchema.pre("save", async function () {
  if (
    !this.isNew ||
    this.role !== "student" ||
    this.studentId
  ) {
    return;
  }

  const lastStudent = await mongoose
    .model("User")
    .findOne({
      studentId: { $exists: true, $ne: "" },
    })
    .sort({ studentId: -1 });

  let nextNumber = 1;

  if (lastStudent?.studentId) {
    const lastNumber = Number(
      lastStudent.studentId.slice(6)
    );

    if (!Number.isNaN(lastNumber)) {
      nextNumber = lastNumber + 1;
    }
  }

  this.studentId = `SP2026${String(nextNumber).padStart(4, "0")}`;
});

// Password Hashing
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);

  this.password = await bcrypt.hash(
    this.password,
    salt
  );
});

// Compare Password
userSchema.methods.matchPassword = async function (
  candidatePassword
) {
  return await bcrypt.compare(
    candidatePassword,
    this.password
  );
};

const User = mongoose.model("User", userSchema);

export default User;
