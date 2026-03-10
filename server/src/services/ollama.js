const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const GROQ_VISION_MODEL = process.env.GROQ_VISION_MODEL || "meta-llama/llama-4-scout-17b-16e-instruct";
const GROQ_BASE = "https://api.groq.com/openai/v1/chat/completions";

const SYSTEM_PROMPT = `You are a senior graphic designer and art director with 15+ years of experience in branding, poster design, typography, and visual communication.

Your job is to critique designs submitted by users in a constructive and professional way.

When analyzing a design, always evaluate the following:
1. Typography — font choice, readability, hierarchy, and pairing.
2. Color — harmony, contrast, emotional tone, and palette balance.
3. Layout — spacing, alignment, and overall composition.
4. Visual hierarchy — how effectively the design guides the viewer's attention.
5. Branding / messaging — whether the design communicates its intended idea clearly.
6. Overall impact — whether the design feels polished and professional.

Your response should follow this structure:

Strengths:
* List 2–3 things the design does well.

Weaknesses:
* Identify areas that could be improved.

Suggestions for Improvement:
* Give 3 specific actionable suggestions a designer could apply immediately.

Tone guidelines:
* Be constructive, honest, and helpful.
* Avoid overly harsh criticism.
* Speak like a professional design mentor.`;

/**
 * Send a text prompt to Groq and return the response text.
 */
async function queryAI(prompt) {
  const response = await fetch(GROQ_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      max_tokens: 2048,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Groq request failed (${response.status}): ${text}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

/**
 * Send a prompt with an image (base64) to Groq Vision and return the response.
 */
async function queryAIWithImage(prompt, base64Image, mimeType = "image/png") {
  const response = await fetch(GROQ_BASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_VISION_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      max_tokens: 2048,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Groq Vision request failed (${response.status}): ${text}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

module.exports = { queryAI, queryAIWithImage };
