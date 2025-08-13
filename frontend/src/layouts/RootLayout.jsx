import { Link } from "react-router-dom";

export default function RootLayout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav">
          <Link to="/" className="brand">
            PABSC
          </Link>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/leagues">Leagues</Link>
          </div>
          <div className="auth-actions">
            <Link to="/login">Log in</Link>
            <Link to="/register" className="btn-primary">
              Register
            </Link>
          </div>
        </nav>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        © {new Date().getFullYear()} PABSC. All rights reserved.
      </footer>
    </div>
  );
}
