export default function SkillSummary({ scores }) {
  if (!scores) return null;

  return (
    <div className="paper">
      <h3>Skill Summary</h3>

      <ul>
        <li>Foundation Knowledge: {scores.foundationPct}%</li>
        <li>Intermediate Knowledge: {scores.intermediatePct}%</li>
      </ul>
    </div>
  );
}
