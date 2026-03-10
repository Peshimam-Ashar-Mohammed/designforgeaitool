import { useState } from "react";
import ChatInterface from "../components/ChatInterface";
import { getIdeas } from "../api";

const QUICK_PROMPTS = [
  "Music Festival Poster",
  "Tech Startup Landing Page",
  "Coffee Shop Branding",
  "Sci-Fi Book Cover",
  "Fitness App UI",
  "Wedding Invitation",
  "Restaurant Menu",
  "Streetwear Brand Logo",
];

const WHAT_YOU_GET = [
  { title: "3 Unique Concepts", desc: "Each idea comes with a distinct theme and direction" },
  { title: "Color Palettes", desc: "Curated hex codes with reasoning for each choice" },
  { title: "Typography Pairings", desc: "Primary and secondary font recommendations" },
  { title: "Visual Direction", desc: "Imagery, textures, and pattern suggestions" },
];

export default function IdeasPage() {
  const [topic, setTopic] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!topic.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: topic.trim() }]);
    setLoading(true);

    try {
      const { ideas } = await getIdeas(topic.trim());
      setMessages((prev) => [...prev, { role: "ai", content: ideas }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: `**Error:** ${err.message}` },
      ]);
    } finally {
      setLoading(false);
      setTopic("");
    }
  }

  return (
    <div className="page ideas-page">
      <header className="page-header">
        <span className="page-label">Ideas</span>
        <h1>Idea Generator</h1>
        <p>Stuck in a creative block? Describe what you need and get instant design inspiration with palettes, typography, and layouts.</p>
      </header>

      {/* What you get section */}
      {messages.length === 0 && (
        <div className="what-you-get">
          <div className="wyg-grid">
            {WHAT_YOU_GET.map((item) => (
              <div key={item.title} className="wyg-card">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="quick-prompts">
        <span className="quick-prompt-label">Quick start:</span>
        {QUICK_PROMPTS.map((p) => (
          <button
            key={p}
            className="quick-prompt-btn"
            onClick={() => { setTopic(p); }}
          >
            {p}
          </button>
        ))}
      </div>

      <ChatInterface messages={messages} loading={loading} />

      <form className="input-form sticky-bottom" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="e.g. A retro-themed music festival poster…"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button type="submit" disabled={loading || !topic.trim()}>
          {loading ? "Thinking…" : "Generate Ideas"}
        </button>
      </form>
    </div>
  );
}
