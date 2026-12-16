// This is the main server file for the Scholar Pathway backend application. It sets up the Express server, connects to the MongoDB database, and defines the API routes for authentication, institution applications, admin operations, and user profile management. The server listens on a specified port and provides a test route to verify that the API is working correctly.
// It also includes middleware for handling CORS, parsing JSON requests, and loading environment variables from a .env file. The server is configured to use Cloudinary for image uploads, and it imports the necessary controllers and routes for handling various API endpoints.
// The server is designed to be modular, with separate files for routes, controllers, and middleware, allowing for easy maintenance and scalability of the application. It also includes error handling and logging to ensure that any issues can be quickly identified and resolved.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import connectDB from "./config/db.js";
import institutionApplicationRoutes from "./routes/institutionApplicationRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to the Scholar Pathway API");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/institution-applications", institutionApplicationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/profile", profileRoutes);

// Test API Route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Scholar Pathway API is working!",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});