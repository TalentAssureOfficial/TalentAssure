import { useLocation, useNavigate } from "react-router-dom";

export default function Scorecard() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <p>No result</p>;

  return (
    <div className="paper">

      <h2>🎯 Decision: {state.decision}</h2>

      <p>📊 Rank Score: {state.rankScore}</p>

      <h3>Breakdown</h3>
      <p>Accuracy: {state.accuracy}%</p>
      <p>Logic: {state.logic}%</p>
      <p>Behaviour: {state.behaviour}%</p>
      <h3>Risk Level: {state.risk}</h3>
<h3>Stability: {state.stability}</h3>
<h3>Confidence: {state.confidence}%</h3>

      <h3>Insights</h3>
      <ul>
        {state.insights.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>

      <h3>Mistakes</h3>
      <ul>
        {(state.mistakes || []).slice(0,5).map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>

      {/* 🔥 CERTIFICATE BUTTON */}
      <button
        onClick={() => navigate("/certificate", { state })}
        style={{ marginTop: "20px" }}
      >
        Download Certificate
      </button>

    </div>
  );
}