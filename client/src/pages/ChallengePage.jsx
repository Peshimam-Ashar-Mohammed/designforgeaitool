import { useState } from "react";
import ChallengeScreen from "../components/ChallengeScreen";
import { getChallenge } from "../api";

const PAST_EXAMPLES = [
  { title: "Futuristic Jazz Festival Poster", diff: "Advanced", tags: ["Poster", "Illustration", "Typography"] },
  { title: "Minimalist Weather App Redesign", diff: "Intermediate", tags: ["UI/UX", "Mobile", "Clean"] },
  { title: "Local Bakery Logo & Card", diff: "Beginner", tags: ["Logo", "Branding", "Print"] },
];

export default function ChallengePage() {
  const [difficulty, setDifficulty] = useState("intermediate");
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  async function handleGenerate() {
    setLoading(true);
    setChallenge(null);

    try {
      const data = await getChallenge(difficulty);
      setChallenge(data.challenge);
      setHistory((prev) => [{ difficulty, timestamp: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
    } catch (err) {
      setChallenge(`**Error:** ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page challenge-page">
      <header className="page-header">
        <span className="page-label">Challenge</span>
        <h1>Design Challenge</h1>
        <p>Pick a difficulty and get a unique, portfolio-worthy design challenge with constraints and inspiration.</p>
      </header>

      <div className="challenge-stats">
        <div className="stat-card">
          <span className="stat-num">∞</span>
          <span className="stat-label">Unique Challenges</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">3</span>
          <span className="stat-label">Difficulty Levels</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">AI</span>
          <span className="stat-label">Generated</span>
        </div>
        <div className="stat-card">
          <span className="stat-num">{history.length}</span>
          <span className="stat-label">Generated Today</span>
        </div>
      </div>

      <ChallengeScreen
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        challenge={challenge}
        loading={loading}
        onGenerate={handleGenerate}
      />

      {/* Example challenges section - show when no challenge generated */}
      {!challenge && !loading && (
        <div className="examples-section">
          <h3 className="examples-title">Example Challenges</h3>
          <div className="examples-list">
            {PAST_EXAMPLES.map((ex) => (
              <div key={ex.title} className="example-card">
                <div className="example-header">
                  <strong>{ex.title}</strong>
                  <span className={`example-diff diff-${ex.diff.toLowerCase()}`}>{ex.diff}</span>
                </div>
                <div className="example-tags">
                  {ex.tags.map((t) => <span key={t} className="example-tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Session history */}
      {history.length > 0 && (
        <div className="session-history">
          <h4>This Session</h4>
          <div className="history-items">
            {history.map((h, i) => (
              <span key={i} className="history-item">
                {h.difficulty} at {h.timestamp}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
