const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

const roleSkills = {
  "MERN Developer": ["html", "css", "javascript", "react", "node", "express", "mongodb", "git"],
  "Data Analyst": ["python", "sql", "excel", "power bi", "tableau", "pandas"],
  "AI ML Engineer": ["python", "machine learning", "deep learning", "numpy", "pandas", "tensorflow"],
  "Cloud Engineer": ["aws", "azure", "linux", "docker", "kubernetes", "networking"]
};
app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    const role = req.body.role;
    const requiredSkills = roleSkills[role];

    res.json({
      role,
      matchedSkills: ["html", "css", "javascript"],
      missingSkills: ["react", "node", "express", "mongodb", "git"],
      matchPercentage: 38
    });

  } catch (error) {
    console.log("ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});