import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome to your Dashboard</h1>

      <p className="dashboard-subtitle">
        Choose your skill area and start proving your job-ready skills
      </p>

      {/* MAIN CARD */}
      <Link to="/test-types" className="test-card">
        <h2>Type of Test</h2>
        <p>Accounts • Tally • Advanced Excel • MIS</p>
        <span className="test-cta">Explore Tests →</span>
      </Link>
    </div>
  );
}
