const express = require("express");
const { queryAI } = require("../services/ollama");
const { challengePrompt } = require("../services/prompts");

const router = express.Router();

const VALID_DIFFICULTIES = ["beginner", "intermediate", "advanced"];

/**
 * POST /api/challenge
 * Body JSON: { difficulty: "beginner" | "intermediate" | "advanced" }
 * Returns an AI-generated design challenge.
 */
router.post("/", async (req, res) => {
  try {
    const { difficulty } = req.body;

    if (!difficulty || !VALID_DIFFICULTIES.includes(difficulty.toLowerCase())) {
      return res.status(400).json({
        error: `Invalid difficulty. Choose one of: ${VALID_DIFFICULTIES.join(", ")}`,
      });
    }

    const prompt = challengePrompt(difficulty.toLowerCase());
    const challenge = await queryAI(prompt);

    res.json({ challenge, difficulty: difficulty.toLowerCase() });
  } catch (err) {
    console.error("Challenge generation error:", err.message);
    res.status(500).json({ error: "Failed to generate challenge. Check your Groq API key." });
  }
});

module.exports = router;
