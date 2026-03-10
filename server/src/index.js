const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const express = require("express");
const cors = require("cors");
const fs = require("fs");

const critiqueRoutes = require("./routes/critique");
const ideaRoutes = require("./routes/idea");
const challengeRoutes = require("./routes/challenge");

const app = express();
const PORT = process.env.PORT || 3001;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

// Routes
app.use("/api/critique", critiqueRoutes);
app.use("/api/idea", ideaRoutes);
app.use("/api/challenge", challengeRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`DesignForge AI server running on http://localhost:${PORT}`);
});
