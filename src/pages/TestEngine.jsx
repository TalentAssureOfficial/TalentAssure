import { useState, useEffect } from "react";
import Layer1 from "./Layer1";
import Layer2 from "./Layer2";
import PurchaseSimulation from "../practical/accounting/PurchaseSimulation";
import { saveAttempt } from "../firebase/attemptService";
import { useNavigate } from "react-router-dom";
import BreakScreen from "../pages/BreakScreen";




const ENGINE_KEY = "TA_ENGINE_STATE";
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
  const navigate = useNavigate();



  const [stage, setStage] = useState(STAGE.READ);
// 🔁 Restore Engine Stage
// 🔁 Restore Engine State




useEffect(() => {
  const freshStart = sessionStorage.getItem("TA_FRESH_START");

  if (freshStart === "YES") {
    localStorage.removeItem(ENGINE_KEY);
    sessionStorage.removeItem("TA_FRESH_START");
    setStage(STAGE.READ);
    return;
  }

  const saved = localStorage.getItem(ENGINE_KEY);

  if (!saved) {
    setStage(STAGE.READ);
    return;
  }

  const parsed = JSON.parse(saved);
  setStage(parsed.stage || STAGE.READ);
}, []);








  const [timeLeft, setTimeLeft] = useState(0);

  // 🔥 TAB WARNING STATE (GLOBAL)
  const [tabWarnings, setTabWarnings] = useState(0);



  // ⏱ TIMER
  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);


// 💾 Save Engine State
useEffect(() => {
  const engineState = {
    stage,
    timeLeft
  };

  localStorage.setItem(ENGINE_KEY, JSON.stringify(engineState));
}, [stage, timeLeft]);


useEffect(() => {
  if (stage === STAGE.DONE) {
    localStorage.removeItem(ENGINE_KEY);
  }
}, [stage]);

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

  // 🚨 GLOBAL TAB / VISIBILITY WARNING (ALL LAYERS)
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
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
  }, []);

  // ================= UI =================

  if (stage === STAGE.READ) {
    return (
      <div style={{ background: "#000", color: "#fff", padding: 40 }}>
        <h2>TalentAssure Skill Assessment</h2>
        <ul>
          <li>Foundation – 10 min (6 wrong = auto fail)</li>
          <li>Intermediate – 8 min</li>
          <li>Practical – Real Job Simulation</li>
        </ul>
        <button
  onClick={() => {
    sessionStorage.setItem("TA_FRESH_START", "YES");
    localStorage.removeItem(ENGINE_KEY);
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
        timeLeft={timeLeft}
        onFinish={() => setTimeLeft(0)}
        onFail={() => setStage(STAGE.DONE)}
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
      timeLeft={timeLeft}
      onFinish={async (data) => {

        console.log("Layer2 finished:", data);

        await saveAttempt({
          phase: "INTERMEDIATE",
          answers: data,
          createdAt: Date.now()
        });

        console.log("Intermediate saved to firestore");

        setStage(STAGE.BREAK2);
        setTimeLeft(3 * 60);
      }}
      onFail={() => {
  localStorage.removeItem(ENGINE_KEY);   // ✅ ADD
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
    return <PurchaseSimulation onFinish={() => setStage(STAGE.DONE)} />;


  return (
    <div style={{ background: "#000", color: "#fff", padding: 40 }}>
      Assessment Completed
    </div>
  );
}
