import { useState } from "react";
import "../styles/TestEngine.css";



function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function Layer1({ questions, timeLeft, onFinish }) {
    const QUESTIONS = questions; 
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);
  const [answers, setAnswers] = useState({});

  const saveAnswer = () => {
     console.log("QUESTION:", QUESTIONS[index]);     // 🔥 यहाँ
  console.log("SELECTED:", selected);             // 🔥 यहाँ
  console.log("CORRECT:", QUESTIONS[index]?.correctAnswerIndex);
    if (selected !== QUESTIONS[index]?.correctAnswerIndex) {
      const newWrong = wrongCount + 1;
      setWrongCount(newWrong);

      if (newWrong >= 6) {
        alert(
          "💡 Don’t worry!\n\n" +
          "You’re very close to being job-ready.\n" +
          "Right now your basics need a little polish.\n\n" +
          "Revise fundamentals and come back stronger 💪"
        );
        onFail(); // auto submit
        return;
      }
    }
    setAnswers(prev => ({
  ...prev,
  [index]: selected
}));

setSaved(true);
  };

  const goNext = () => {
  if (!saved) return;

  if (index + 1 === QUESTIONS.length) {
    onFinish(answers); // 🔥 correct
  } else {
    setIndex(index + 1);
    const nextAnswer = answers[index + 1];
    setSelected(nextAnswer ?? null);
    setSaved(false);
  }
};

  const goPrev = () => {
    if (index === 0) return;
    setIndex(index - 1);
  const prevAnswer = answers[index - 1];
setSelected(prevAnswer ?? null);
    setSaved(false);
  };

  return (
    <div className="ta-test-root">
      <div className="ta-container">

        {/* HEADER */}
        <div className="ta-header">
          <span className="ta-layer-title">Foundation Layer</span>
          <div className="ta-timer-box">{formatTime(timeLeft)}</div>
        </div>

        {/* QUESTION CARD */}
        <div className="ta-question-card">
          <div className="ta-question">
            {QUESTIONS[index]?.question}
          </div>

          {QUESTIONS[index].options.map((op, i) => (
            <div
              key={i}
              className={`ta-option ${selected === i ? "selected" : ""}`}
              onClick={() => {
                setSelected(i);
                setSaved(false);
              }}
            >
              <span className="ta-radio">
                {selected === i && <span className="ta-radio-dot" />}
              </span>
              <span className="ta-option-text">{op}</span>
            </div>
          ))}

         
        </div>

        {/* NAVIGATION */}
        <div className="ta-nav">
          <button onClick={goPrev} disabled={index === 0}>
            ⬅ Prev
          </button>

          <button
            className="save-btn"
            disabled={selected === null}
            onClick={saveAnswer}
          >
            💾 Save
          </button>

          <button onClick={goNext} disabled={!saved}>
            Next ➡
          </button>
        </div>

      </div>
    </div>
  );
}
