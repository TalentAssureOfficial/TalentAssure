import { useLocation } from "react-router-dom";

export default function Scorecard() {
  const { state } = useLocation();

  if (!state) return <div>No Data</div>;

  return (
    <div style={{ padding: "30px", background: "#0b0b0b", color: "white" }}>

      <h2>TalentAssure Candidate Evaluation Report</h2>

      <h3 style={{ color: "lightgreen" }}>
        ✔ {state.status}
      </h3>

      <h2>Score: {state.score} / 100</h2>

      {/* PERFORMANCE */}
      <div style={{ marginTop: "20px" }}>
        <p>Accuracy: {state.accuracy}%</p>
        <progress value={state.accuracy} max="100" />

        <p>Logic: {state.logic}%</p>
        <progress value={state.logic} max="100" />

        <p>Confidence: {state.confidence}%</p>
        <progress value={state.confidence} max="100" />
      </div>

      {/* PRACTICAL */}
      <div style={{ marginTop: "20px" }}>
        <h3>Practical Skills</h3>
        <p>Score: {state.practicalScore}%</p>
      </div>

      {/* FINAL */}
      <div style={{ marginTop: "30px" }}>
        <h2>Final Verdict</h2>
        <p>{state.status}</p>
      </div>

    </div>
  );
}