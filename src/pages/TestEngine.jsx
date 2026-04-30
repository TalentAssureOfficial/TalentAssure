import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layer1 from "./Layer1";
import Layer2 from "./Layer2";
import PurchaseSimulation from "../practical/accounting/PurchaseSimulation";
import { saveAttempt } from "../firebase/attemptService";
import { useNavigate } from "react-router-dom";
import BreakScreen from "../pages/BreakScreen";
import { evaluateAttempt } from "../evaluation/evaluationEngine";
import { getQuestions } from "../getQuestions";

function getRandom(all, role, layer, count) {
  return all
    .filter(q => q.role === role && q.layer === layer)
    .sort(() => 0.5 - Math.random())
    .slice(0, count);
}

const STAGE = {
  READ: "read",
  L1: "l1",
  BREAK1: "b1",
  L2: "l2",
  BREAK2: "b2",
  PRACTICAL: "p",
  DONE: "done",
};

export default function TestEngine() {

   const { state } = useLocation();          // 🔥 YAHAN ADD
  const selectedRole = state?.role;         // 🔥 YAHAN ADD

  console.log("🔥 TEST ENGINE ROLE:", selectedRole);
  
  const navigate = useNavigate();
  

  const [stage, setStage] = useState(STAGE.READ);
  const [timeLeft, setTimeLeft] = useState(0);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [finalData, setFinalData] = useState({
  layer1: null,
  layer2: null,
  partA: null,
  partB: null,
});
const [questions, setQuestions] = useState([]);

// 🔥 YAHAN PASTE KAR
useEffect(() => {
  async function load() {
    const all = await getQuestions();

    if (!selectedRole) return;

    const foundation = getRandom(all, selectedRole, "FOUNDATION", 15);
    const intermediate = getRandom(all, selectedRole, "INTERMEDIATE", 10);
    const partA = getRandom(all, selectedRole, "PART_A", 10);
    const partB = getRandom(all, selectedRole, "PART_B", 5);

    console.log("🔥 TEST GENERATED", {
      foundation,
      intermediate,
      partA,
      partB
    });

    setQuestions({
      foundation,
      intermediate,
      partA,
      partB
    });
  }

  load();
}, [selectedRole]);


  // ⏱ TIMER
  
  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  // 🔁 AUTO STAGE SWITCH
  useEffect(() => {
    if (timeLeft !== 0) return;

    if (stage === STAGE.L1) {
      setStage(STAGE.BREAK1);
      setTimeLeft(60);
    } else if (stage === STAGE.BREAK1) {
      setStage(STAGE.L2);
      setTimeLeft(8 * 60);
    } else if (stage === STAGE.L2) {
      setStage(STAGE.BREAK2);
      setTimeLeft(3 * 60);
    } else if (stage === STAGE.BREAK2) {
      setStage(STAGE.PRACTICAL);
    }
  }, [timeLeft, stage]);

  // 🚨 TAB SWITCH WARNING
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabWarnings((prev) => {
          const next = prev + 1;

          if (next === 1) {
            alert("⚠️ Warning 1: Tab switch detected");
          } else if (next === 2) {
            alert("⚠️ Final Warning: Next tab switch will auto submit test");
          } else if (next >= 3) {
            alert("❌ Test auto submitted due to multiple tab switches");
            setStage(STAGE.DONE);
          }

          return next;
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // ================= UI =================

  if (stage === STAGE.READ) {
    return (
      <div style={{ background: "#000", color: "#fff", padding: 40 }}>
        <h2>TalentAssure Skill Assessment</h2>
        <h3>Select Role</h3>


        
        <ul>
          <li>Foundation – 10 min (6 wrong = auto fail)</li>
          <li>Intermediate – 8 min</li>
          <li>Practical – Real Job Simulation</li>
        </ul>

        <button
          onClick={() => {
            setStage(STAGE.L1);
            setTimeLeft(10 * 60);
          }}
        >
          Start Test
        </button>
      </div>
    );
  }

 if (stage === STAGE.L1)
  return (
   <Layer1
  questions={questions.foundation || []}   // 🔥 ADD THIS
  timeLeft={timeLeft}
  onFinish={(data) => {
        console.log("🔥 Layer1 Data:", data);

        setFinalData(prev => ({
          ...prev,
          layer1: data
        }));

        setTimeLeft(0);
      }}
      onFail={() => setStage(STAGE.DONE)} // 🔥 ये रखना जरूरी है
    />
  );
  if (stage === STAGE.BREAK1)
    return (
      <div style={{ background: "#000", color: "#fff", padding: 40 }}>
        Break: {timeLeft}s
      </div>
    );

  if (stage === STAGE.L2)
    return (
     <Layer2
  questions={questions.intermediate || []}   // 🔥 ADD THIS
  timeLeft={timeLeft}
  onFinish={(data) => {
    console.log("Layer2 finished:", data);

    setFinalData(prev => ({
      ...prev,
      layer2: data
    }));

    setStage(STAGE.BREAK2);
    setTimeLeft(3 * 60);
  }}
  onFail={() => {
    alert("Good effort 👍 Practice more and try again");
    navigate("/dashboard");
  }}
/>
    );

  if (stage === STAGE.BREAK2)
    return (
      <BreakScreen
        seconds={180}
        onDone={() => setStage(STAGE.PRACTICAL)}
      />
    );

if (stage === STAGE.PRACTICAL)
  return (
    <PurchaseSimulation
  partAQuestions={questions.partA || []}   // 🔥 ADD THIS
  partBQuestions={questions.partB || []}   // 🔥 ADD THIS

  onFinish={async (data) => {

    console.log("🔥 PRACTICAL DATA:", data);

    const fullData = {
      ...finalData,
      partA: data.partA,
      partB: data.partB,
      createdAt: Date.now(),
      testId: "TA-" + Date.now()
    };

    console.log("🔥 FINAL DATA:", fullData);

    console.log("🔥 FULL TEST SAVED");

   
const result = evaluateAttempt({
  answers: {
    ...fullData.partA,
    ...fullData.partB
  },
  behaviour: {},
  questions: []
});

    navigate("/scorecard", { state: result });
  }}
/>
  );

  return (
    <div style={{ background: "#000", color: "#fff", padding: 40 }}>
      Assessment Completed
    </div>
  );
}