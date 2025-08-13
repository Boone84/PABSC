// src/components/Header.jsx
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navLink = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          PABSC
        </Link>

        <button
          className={`hamburger ${open ? "is-open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`menu ${open ? "open" : ""}`}>
          <nav className="nav" role="navigation" aria-label="Primary">
            <NavLink to="/" end className={navLink}>
              Home
            </NavLink>
            <NavLink to="/leagues" className={navLink}>
              Leagues
            </NavLink>
          </nav>

          <div className="auth">
            <NavLink to="/login" className="btn btn-ghost">
              Login
            </NavLink>
            <NavLink to="/register" className="btn btn-primary">
              Register
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}
