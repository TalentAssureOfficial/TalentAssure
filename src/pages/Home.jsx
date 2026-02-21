import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <h1>Premium Online Test Platform</h1>
        <p>Prepare for jobs with AI-powered assessments.</p>

        <div className="cta-box">
          <Link to="/signup" className="cta-btn">
            Start Free Skill Test
          </Link>
        </div>
      </div>
    </div>
  );
}
