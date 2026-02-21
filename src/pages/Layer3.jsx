
import { useLocation } from "react-router-dom";
import JobPracticalMap from "./config/jobPracticalMap";
import JobBasedWorkspace from "../components/JobBasedWorkspace";


export default function Layer3({ duration, onComplete }) {
  const location = useLocation();
  const selectedJob = location.state?.job;
  const practicalType = jobPracticalMap[selectedJob]?.[0];


 return (
  <div>
    <h1>Layer 3 – Practical Round</h1>

    {/* JOB BASED PRACTICAL */}
    <JobBasedWorkspace practicalType={practicalType} />

    <br />

    <button onClick={onComplete}>
      Submit Practical Test
    </button>
  </div>
);
}