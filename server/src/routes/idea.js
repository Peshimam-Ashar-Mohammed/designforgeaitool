const express = require("express");
const { queryAI } = require("../services/ollama");
const { ideaPrompt } = require("../services/prompts");

const router = express.Router();

/**
 * POST /api/idea
 * Body JSON: { topic: string }
 * Returns AI-generated design ideas.
 */
router.post("/", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return res.status(400).json({ error: "A topic is required." });
    }

    const prompt = ideaPrompt(topic.trim());
    const ideas = await queryAI(prompt);

    res.json({ ideas });
  } catch (err) {
    console.error("Idea generation error:", err.message);
    res.status(500).json({ error: "Failed to generate ideas. Check your Groq API key." });
  }
});

module.exports = router;
