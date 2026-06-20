import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import customerEnquiryRoutes from "./routes/customer/enquiriesRoutes.js";
import customerLeadRoutes from "./routes/customer/leadsRoutes.js";
import adminEnquiryRoutes from "./routes/admin/enquiriesRoutes.js";
import adminLeadRoutes from "./routes/admin/leadsRoutes.js";
import adminProjectRoutes from "./routes/admin/projectRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001"],
  credentials: true
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Serve static uploads
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Auth routes (shared — register, login, me)
app.use("/api/auth", authRoutes);

// Customer routes
app.use("/api/customer/enquiries", customerEnquiryRoutes);
app.use("/api/customer/leads", customerLeadRoutes);

// Admin routes
app.use("/api/admin/enquiries", adminEnquiryRoutes);
app.use("/api/admin/leads", adminLeadRoutes);
app.use("/api/projects", adminProjectRoutes);

// Base64 Upload Endpoint
app.post("/api/upload", (req, res) => {
  const { image } = req.body;
  if (!image) {
    return res.status(400).json({ message: "No image data provided" });
  }

  try {
    const uploadsDir = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const matches = image.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ message: "Invalid base64 image data" });
    }

    const ext = matches[1].split("/")[1];
    const buffer = Buffer.from(matches[2], "base64");
    const filename = `project_${Date.now()}.${ext}`;
    const filepath = path.join(uploadsDir, filename);

    fs.writeFileSync(filepath, buffer);

    const imageUrl = `http://localhost:5000/uploads/${filename}`;
    res.json({ imageUrl });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Failed to upload image" });
  }
});

// Root health check
app.get("/", (req, res) => {
  res.json({ message: "ELARC Interior Design API is active", version: "2.0" });
});

export default app;
