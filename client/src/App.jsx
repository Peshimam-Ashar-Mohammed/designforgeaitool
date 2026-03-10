import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CritiquePage from "./pages/CritiquePage";
import IdeasPage from "./pages/IdeasPage";
import ChallengePage from "./pages/ChallengePage";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/critique" element={<CritiquePage />} />
          <Route path="/ideas" element={<IdeasPage />} />
          <Route path="/challenge" element={<ChallengePage />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <span>DesignForge &mdash; Built for designers</span>
        <div className="footer-links">
          <a href="https://groq.com" target="_blank" rel="noreferrer">Groq</a>
          <span>/</span>
          <a href="https://github.com" target="_blank" rel="noreferrer">Source</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
