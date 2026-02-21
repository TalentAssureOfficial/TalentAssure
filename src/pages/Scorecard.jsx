export default function Scorecard({ evaluation }) {
  return (
    <div className="paper">
      <h2>Final Recommendation: {evaluation.recommendation}</h2>

      <h4>Knowledge Depth</h4>
      <p>Foundation: {evaluation.scores.foundationPct}%</p>
      <p>Intermediate: {evaluation.scores.intermediatePct}%</p>

      <h4>Behaviour Risk</h4>
      <p>{evaluation.behaviourRisk}</p>
    </div>
  );
}
