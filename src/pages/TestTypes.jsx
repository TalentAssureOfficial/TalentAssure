import { Link } from "react-router-dom";   // ✅ YE LINE MISSING THI
import "../styles/JobCards.css";

export default function TestTypes() {
  return (
    <div className="jobs-page">
      <h1 className="jobs-title">Choose Your Test</h1>

      <div className="jobs-grid">
        <div className="job-card">
          <h2>Accounts Executive</h2>
          <p>Tally • GST • Accounting • Excel</p>
          <Link to="/test-rules" state={{ job: "Accounts Executive" }}>
 
            <button className="start-btn">Start Skill Test</button>
          </Link>
        </div>

        <div className="job-card">
          <h2>Junior Accountant</h2>
          <p>Tally • Journal Entries • GST Basics</p>
        <Link to="/test-rules" state={{ job: "Accounts Executive" }}>

            <button className="start-btn">Start Skill Test</button>
          </Link>
        </div>

        <div className="job-card">
          <h2>MIS Executive</h2>
          <p>Advanced Excel • Reports • Data Handling</p>
         <Link to="/test-rules" state={{ job: "Accounts Executive" }}>

            <button className="start-btn">Start Skill Test</button>
          </Link>
        </div>

        <div className="job-card">
          <h2>Billing Executive</h2>
          <p>Invoicing • GST Billing • Tally</p>
          <Link to="/test-rules" state={{ job: "Accounts Executive" }}>

            <button className="start-btn">Start Skill Test</button>
          </Link>
        </div>

        <div className="job-card">
          <h2>Accounts & MIS Executive</h2>
          <p>Tally • Excel • MIS Reports</p>
          <Link to="/test-rules" state={{ job: "Accounts Executive" }}>

            <button className="start-btn">Start Skill Test</button>
          </Link>
        </div>

        <div className="job-card">
          <h2>Office Executive</h2>
          <p>MS Office • Email • Documentation</p>
          <Link to="/test-rules" state={{ job: "Accounts Executive" }}>

            <button className="start-btn">Start Skill Test</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
