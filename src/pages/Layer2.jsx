import { useState, useEffect } from "react";
import "../styles/TestEngine.css";

const QUESTIONS = new Array(10).fill(0).map((_, i) => ({
  questionText: `Intermediate Job Knowledge Question ${i + 1}`,
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: 0
}));

export default function Layer2({ timeLeft, onFinish, onFail }) {

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [reason, setReason] = useState("");
  const [answers, setAnswers] = useState({});
  const [saved, setSaved] = useState(false);

  const reasonCount =
    Object.values(answers).filter(a => a?.reason?.length > 5).length;

  const LS_KEY = "TA_LAYER2_STATE";

  /* =======================
     💾 SAVE SESSION
  ======================= */
  useEffect(() => {
    const payload = { index, selected, reason, answers };
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
  }, [index, selected, reason, answers]);

  /* =======================
     🔄 RESTORE SESSION
  ======================= */
  useEffect(() => {
    const saved = localStorage.getItem(LS_KEY);
    if (!saved) return;

    const data = JSON.parse(saved);
    setIndex(data.index || 0);
    setSelected(data.selected ?? null);
    setReason(data.reason || "");
    setAnswers(data.answers || {});
  }, []);

  /* =======================
      SAVE ANSWER
  ======================= */
  const saveAnswer = () => {
    if (selected === null) {
      alert("Option select karo");
      return;
    }

    if (!reason.trim()) {
      alert("Reason likhna compulsory hai");
      return;
    }

    setAnswers(prev => ({
      ...prev,
      [index]: {
        selectedOption: selected,
        selectedText: QUESTIONS[index].options[selected],
        question: QUESTIONS[index].questionText,
        reason: reason.trim()
      }
    }));

    setSaved(true);
  };

  /* =======================
        PREVIOUS
  ======================= */
  const goPrev = () => {
    if (index === 0) return;

    const prevIndex = index - 1;
    setIndex(prevIndex);

    const prev = answers[prevIndex];
    if (prev) {
      setSelected(prev.selectedOption);
      setReason(prev.reason);
      setSaved(true);
    } else {
      setSelected(null);
      setReason("");
      setSaved(false);
    }
  };

  /* =======================
          NEXT
  ======================= */
  const goNext = () => {

    if (!saved) {
      alert("Pehle Save karo");
      return;
    }

    // last question
   if (index + 1 === QUESTIONS.length) {

  if (reasonCount >= 6) {

    const finalAnswers = {
      ...answers,
      [index]: {
        selectedOption: selected,
        selectedText: QUESTIONS[index].options[selected],
        question: QUESTIONS[index].questionText,
        reason: reason.trim()
      }
    };

    localStorage.removeItem("TA_LAYER2_STATE");

    onFinish(finalAnswers); // 🔥 FIXED
      } else {
        alert("Minimum 6 questions me reason likhna compulsory hai");
        onFail();
      }
      return;
    }

    const nextIndex = index + 1;
    setIndex(nextIndex);

    const next = answers[nextIndex];
    if (next) {
      setSelected(next.selectedOption);
      setReason(next.reason);
      setSaved(true);
    } else {
      setSelected(null);
      setReason("");
      setSaved(false);
    }
  };

  return (
    <div className="ta-test-root">
      <div className="ta-container">

        {/* HEADER */}
        <div className="ta-header">
          <span>Intermediate Layer</span>

          <div className="ta-timer-box">
            {Math.floor(timeLeft / 60)}:
            {String(timeLeft % 60).padStart(2, "0")}
          </div>

          <div>Reasons Written: {reasonCount}/6</div>
        </div>

        {/* QUESTION */}
        <div className="ta-question-card">

          <h3>{QUESTIONS[index].questionText}</h3>

          {QUESTIONS[index].options.map((op, i) => (
            <div
              key={i}
              className={`ta-option ${selected === i ? "selected" : ""}`}
              onClick={() => {
                setSelected(i);
                setSaved(false);
              }}
            >
              {op}
            </div>
          ))}

          <textarea
            placeholder="Why did you choose this option?"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

        </div>

        {/* NAV */}
        <div className="ta-nav-row">

          <button onClick={goPrev}>⬅ Prev</button>

          <button className="save-btn" onClick={saveAnswer}>
            💾 Save
          </button>

          <button onClick={goNext}>Next ➡</button>

        </div>

      </div>
    </div>
  );
}