import ReactMarkdown from "react-markdown";

const DIFFICULTIES = ["beginner", "intermediate", "advanced"];

export default function ChallengeScreen({
  difficulty,
  setDifficulty,
  challenge,
  loading,
  onGenerate,
}) {
  return (
    <div className="challenge-screen">
      <div className="difficulty-selector">
        {DIFFICULTIES.map((d) => (
          <button
            key={d}
            className={`diff-btn ${difficulty === d ? "active" : ""}`}
            onClick={() => setDifficulty(d)}
          >
            {d.charAt(0).toUpperCase() + d.slice(1)}
          </button>
        ))}
      </div>

      <button
        className="generate-btn"
        onClick={onGenerate}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Challenge"}
      </button>

      {challenge && (
        <div className="challenge-card">
          <ReactMarkdown>{challenge}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
