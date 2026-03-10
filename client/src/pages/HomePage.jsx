import { Link } from "react-router-dom";

const FEATURES = [
  {
    num: "01",
    title: "Design Critique",
    desc: "Upload your work and receive detailed, professional feedback on typography, color, layout, and more.",
    link: "/critique",
  },
  {
    num: "02",
    title: "Idea Generator",
    desc: "Break through creative blocks with AI-powered concepts, palettes, and typography pairings.",
    link: "/ideas",
  },
  {
    num: "03",
    title: "Design Challenges",
    desc: "Sharpen your skills with unique briefs and constraints at beginner, intermediate, or advanced levels.",
    link: "/challenge",
  },
];

const STEPS = [
  { num: "01", title: "Describe Your Project", desc: "Tell us what you're working on — a poster, website, brand, or anything creative." },
  { num: "02", title: "AI Analyzes & Creates", desc: "Our AI processes your input and generates tailored, professional-quality feedback in seconds." },
  { num: "03", title: "Refine & Build", desc: "Use the insights to improve your work. Come back anytime for fresh ideas and challenges." },
];

const SHOWCASE = [
  { label: "Typography", value: "8/10", detail: "Strong font pairing with clear hierarchy" },
  { label: "Color Harmony", value: "9/10", detail: "Complementary palette with good contrast" },
  { label: "Layout", value: "7/10", detail: "Consider more whitespace in the header area" },
  { label: "Visual Flow", value: "8/10", detail: "Natural eye movement from top to bottom" },
];

export default function HomePage() {
  return (
    <div className="page home-page">
      <section className="hero">
        <span className="hero-label">Design tools, AI-powered</span>
        <h1 className="hero-title">
          Your <em>design</em><br />critique studio
        </h1>
        <p className="hero-sub">
          Professional design critiques, creative ideas, and unique challenges — powered by AI, completely free.
        </p>
        <div className="hero-actions">
          <Link to="/critique" className="btn-primary">Start Creating</Link>
          <Link to="/ideas" className="btn-secondary">Explore Ideas</Link>
        </div>
        <div className="hero-meta">
          <div className="hero-meta-item">
            <span className="hero-meta-val">3</span>
            <span className="hero-meta-label">Tools</span>
          </div>
          <div className="hero-meta-item">
            <span className="hero-meta-val">Free</span>
            <span className="hero-meta-label">Always</span>
          </div>
          <div className="hero-meta-item">
            <span className="hero-meta-val">Fast</span>
            <span className="hero-meta-label">Responses</span>
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="section-header">
          <span className="section-label">Features</span>
          <h2 className="section-title">What You Can Do</h2>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <Link to={f.link} key={f.title} className="feature-card">
              <span className="feature-num">{f.num}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <span className="feature-link">Enter &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-showcase">
        <div className="section-header">
          <span className="section-label">Preview</span>
          <h2 className="section-title">What a Critique Looks Like</h2>
          <p className="section-sub">Upload any design and get structured, actionable feedback.</p>
        </div>
        <div className="showcase-grid">
          {SHOWCASE.map((s) => (
            <div key={s.label} className="showcase-card">
              <div className="showcase-header">
                <span className="showcase-label">{s.label}</span>
                <span className="showcase-score">{s.value}</span>
              </div>
              <p className="showcase-detail">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-steps">
        <div className="section-header">
          <span className="section-label">Process</span>
          <h2 className="section-title">How It Works</h2>
        </div>
        <div className="steps-grid">
          {STEPS.map((s) => (
            <div key={s.num} className="step-card">
              <span className="step-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to Level Up?</h2>
        <p>No sign-up. No payment. Just start.</p>
        <Link to="/critique" className="btn-primary btn-lg">Get Started</Link>
      </section>
    </div>
  );
}
