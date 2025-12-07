import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { appendToSheet } from "./sheets.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

// Contact form API
app.post("/api/contact", async (req, res) => {
  try {
    const { name, phone, email, enquiry } = req.body;

    // Validate data
    if (!name || !email || !enquiry) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Prepare row for Google Sheets
    const row = [
      name,
      phone || "-",
      email,
      enquiry,
      new Date().toISOString(),
    ];

    await appendToSheet(row);

    return res.json({
      success: true,
      message: "Saved successfully",
    });

  } catch (err) {
    console.error("Server Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
