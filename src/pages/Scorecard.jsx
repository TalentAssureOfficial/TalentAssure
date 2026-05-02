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

   <h2>Score: {(state?.finalScore ?? 0)} / 100</h2>
{/* 🔥 ERROR ANALYSIS */}
<h3>Error Analysis</h3>
<ul>
  {state.errors?.map((e, i) => (
    <li key={i}>{e}</li>
  ))}
</ul>
      {/* PERFORMANCE */}
      <div style={{ marginTop: "20px" }}>
        <p>Accuracy: {state?.accuracy || 0}%</p>
        <progress value={state?.accuracy || 0} max="100" />

        <p>Logic: {state?.logic || 0}%</p>
        <progress value={state?.logic || 0} max="100" />

        <p>Confidence: {state?.confidence || 0}%</p>
        <progress value={state?.confidence || 0} max="100" />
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