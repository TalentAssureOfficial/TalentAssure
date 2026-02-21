export default function AdminResultTable({ results }) {
  if (!results || results.length === 0) {
    return <p>No test results yet.</p>;
  }

  return (
    <div className="paper">
      <h3>Admin Result View</h3>

      <table className="doc-table">
        <thead>
          <tr>
            <th>Test ID</th>
            <th>Recommendation</th>
            <th>Behaviour Risk</th>
            <th>Foundation %</th>
            <th>Intermediate %</th>
            <th>Auto Submits</th>
            <th>Tab Switch</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r, i) => (
            <tr key={i}>
              <td>{r.testId}</td>
              <td>{r.evaluation?.recommendation}</td>
              <td>{r.evaluation?.behaviourRisk}</td>
              <td>{r.evaluation?.scores?.foundationPct}%</td>
              <td>{r.evaluation?.scores?.intermediatePct}%</td>
              <td>{r.behaviourLog?.autoSubmitCount}</td>
              <td>{r.tabSwitchCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
