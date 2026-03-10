import { useState } from "react";
import ImageUpload from "../components/ImageUpload";
import ChatInterface from "../components/ChatInterface";
import { getCritique } from "../api";

const TIPS = [
  "Include your target audience for more relevant feedback",
  "Mention the platform (web, print, social) for context",
  "Describe the mood you're going for",
  "Share what you're most unsure about",
];

const CRITERIA = [
  { icon: "Aa", label: "Typography", desc: "Font choices, readability, hierarchy" },
  { icon: "◐", label: "Color Harmony", desc: "Palette cohesion and contrast" },
  { icon: "◈", label: "Visual Hierarchy", desc: "Focus points and flow" },
  { icon: "⊞", label: "Spacing", desc: "Padding, margins, breathing room" },
  { icon: "▦", label: "Layout", desc: "Grid, alignment, composition" },
];

export default function CritiquePage() {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!description.trim() && !file) return;

    const userMsg = description.trim() || "(uploaded design for critique)";
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const { feedback } = await getCritique(file, description);
      setMessages((prev) => [...prev, { role: "ai", content: feedback }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: `**Error:** ${err.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page critique-page">
      <header className="page-header">
        <span className="page-label">Critique</span>
        <h1>Design Critique</h1>
        <p>Upload your design and get professional art-director level feedback with scores and actionable suggestions.</p>
      </header>

      {/* What gets analyzed */}
      <div className="criteria-grid">
        {CRITERIA.map((c) => (
          <div key={c.label} className="criteria-card">
            <span className="criteria-icon">{c.icon}</span>
            <div>
              <strong>{c.label}</strong>
              <span className="criteria-desc">{c.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <ImageUpload onFileSelect={setFile} />

      <form className="input-form" onSubmit={handleSubmit}>
        <textarea
          placeholder="Describe your design, its goals, target audience…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Analyzing…" : "Get Critique"}
        </button>
      </form>

      {messages.length === 0 && !loading && (
        <div className="tips-section">
          <h3 className="tips-title">Tips for better feedback</h3>
          <div className="tips-grid">
            {TIPS.map((t, i) => (
              <div key={i} className="tip-card">
                <span className="tip-num">{String(i + 1).padStart(2, "0")}</span>
                <p>{t}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <ChatInterface messages={messages} loading={loading} />
    </div>
  );
}
