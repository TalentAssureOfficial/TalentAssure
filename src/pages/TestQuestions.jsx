import { Link } from "react-router-dom";

export default function TestQuestions() {
  return (
    <div style={{ minHeight: "100vh", background: "#0b0b0b", padding: "40px", color: "white" }}>
      <Link to="/test-rules" style={{ color: "gold" }}>⬅ Back</Link>

      <h1 style={{ marginTop: "30px", color: "gold" }}>
        Test Questions Page
      </h1>

      <p style={{ color: "#ccc" }}>
        Questions will be loaded here (Phase 2).
      </p>
    </div>
  );
}
