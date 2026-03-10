const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { queryAI, queryAIWithImage } = require("../services/ollama");
const { critiquePrompt } = require("../services/prompts");

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: path.join(__dirname, "..", "..", "uploads"),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(ext && mime ? null : new Error("Only image files are allowed"), ext && mime);
  },
});

/**
 * POST /api/critique
 * Body (multipart/form-data): image file + description text
 * Returns AI critique of the uploaded design.
 */
router.post("/", upload.single("image"), async (req, res) => {
  try {
    console.log("[critique] hit — file:", req.file ? req.file.originalname : "none", "| desc:", req.body.description?.substring(0, 60));
    const description = req.body.description || "No description provided.";
    const prompt = critiquePrompt(description);
    let feedback;

    if (req.file) {
      const imgBuffer = fs.readFileSync(req.file.path);
      const base64 = imgBuffer.toString("base64");
      const mime = req.file.mimetype || "image/png";
      console.log("[critique] calling vision model, image size:", imgBuffer.length, "bytes, mime:", mime);
      feedback = await queryAIWithImage(prompt, base64, mime);
      fs.unlink(req.file.path, () => {});
    } else {
      console.log("[critique] calling text model (no image)");
      feedback = await queryAI(prompt);
    }

    console.log("[critique] success, response length:", feedback.length);
    res.json({ feedback });
  } catch (err) {
    console.error("[critique] FULL ERROR:", err);
    res.status(500).json({ error: err.message || "Failed to generate critique." });
  }
});

module.exports = router;
