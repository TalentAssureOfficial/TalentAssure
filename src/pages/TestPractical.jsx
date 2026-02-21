import PracticalWorkspace from "../components/PracticalWorkspace";
import "../styles/practical.css";

export default function TestPractical() {
  return (
    <div className="practical-container">
      <div className="instructions">
        <h2>Level 3 – Practical Round</h2>
        <ul>
          <li>Create your own format</li>
          <li>No predefined template</li>
          <li>Formula logic required</li>
          <li>Tab switch → warning</li>
          <li>3 warnings → auto submit</li>
        </ul>
      </div>

      <PracticalWorkspace />
    </div>
  );
}
