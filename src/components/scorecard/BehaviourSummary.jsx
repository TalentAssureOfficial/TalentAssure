export default function BehaviourSummary({ behaviour, tabSwitch }) {
  if (!behaviour) return null;

  return (
    <div className="paper">
      <h3>Behaviour Summary</h3>

      <ul>
        <li>Total Edits: {behaviour.editCount}</li>
        <li>Corrections Made: {behaviour.correctionCount}</li>
        <li>Auto Submits: {behaviour.autoSubmitCount}</li>
        <li>Tab Switches: {tabSwitch}</li>
      </ul>
    </div>
  );
}
