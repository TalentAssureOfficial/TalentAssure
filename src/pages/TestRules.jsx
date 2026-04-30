import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function TestRules() {

   const { state } = useLocation();        // 🔥 YAHAN
  const navigate = useNavigate();         // 🔥 YAHAN

  const role = state?.role;               // 🔥 YAHAN
  console.log("🔥 RULE PAGE ROLE:", role);
  return (
    <div style={container}>
      <div style={header}>
       <Link to="/test-types" style={backBtn}>⬅ Back</Link>
 <h1 style={{ color: "gold" }}>Test Instructions</h1>
      </div>

      <div style={rulesBox}>
        <ul style={rulesList}>
          <li>⏱️ Test once started cannot be paused</li>
          <li>🚫 Do not switch tabs or windows</li>
          <li>⚠️ 1st warning → Alert</li>
          <li>⚠️ 2nd warning → Final warning</li>
          <li>❌ 3rd warning → Test auto submitted</li>
          <li>📜 Result & certificate after completion</li>
        </ul>

      <button
  style={startBtn}
  onClick={() => navigate("/test", { state: { role } })}
>
  Start Skill Test
</button>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#000000",
  color: "white",
  padding: "40px",
};


const header = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
};

const backBtn = {
  color: "gold",
  textDecoration: "none",
  fontWeight: "bold",
};

const rulesBox = {
  maxWidth: "800px",
  margin: "40px auto",
  background: "#111",
  padding: "30px",
  borderRadius: "10px",
};

const rulesList = {
  lineHeight: "1.8",
  color: "#ddd",
};

const startBtn = {
  marginTop: "30px",
  padding: "14px 32px",
  background: "gold",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold",
  cursor: "pointer",
};
