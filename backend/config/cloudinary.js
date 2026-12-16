
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Safe Configuration Check
console.log("Cloudinary Configuration:", {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME
    ? "Loaded"
    : "Missing",

  apiKey: process.env.CLOUDINARY_API_KEY
    ? "Loaded"
    : "Missing",

  apiSecret: process.env.CLOUDINARY_API_SECRET
    ? "Loaded"
    : "Missing",
});

export default cloudinary;
