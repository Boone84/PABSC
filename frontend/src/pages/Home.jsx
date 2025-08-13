import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="stack gap-lg">
      <h1 className="h1">Run your league the easy way</h1>
      <p className="lead">
        Schedule games and practices, manage teams, and collect league fees —
        all in one mobile-friendly app.
      </p>
      <div className="row gap-sm">
        <Link to="/leagues" className="btn btn-primary">
          View Leagues
        </Link>
        <Link to="/register" className="btn btn-ghost">
          Get Started
        </Link>
      </div>

      <div className="feature-grid">
        <div className="card">
          <h3>Scheduling</h3>
          <p>Create balanced schedules and keep everyone in sync.</p>
        </div>
        <div className="card">
          <h3>Payments</h3>
          <p>Stripe-powered payments for league fees.</p>
        </div>
        <div className="card">
          <h3>Messaging</h3>
          <p>Keep teams updated with announcements and reminders.</p>
        </div>
      </div>
    </section>
  );
}
