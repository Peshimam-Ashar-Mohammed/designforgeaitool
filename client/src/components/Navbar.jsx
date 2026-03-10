import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">
        <span className="brand-icon">DF</span> DesignForge
      </NavLink>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/critique">Critique</NavLink>
        <NavLink to="/ideas">Ideas</NavLink>
        <NavLink to="/challenge">Challenge</NavLink>
      </div>
    </nav>
  );
}
