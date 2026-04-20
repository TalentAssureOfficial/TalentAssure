import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/practical.css";

/* 🔥 FIREBASE + ENGINE */
import { saveAttempt } from "../../firebase/attemptService";
import { evaluateAttempt } from "../../evaluation/evaluationEngine";

/* =======================
   📦 DOCUMENT IMPORTS
======================= */
import { EMPTY_PURCHASE } from "../../common/emptyTemplates";


import PurchaseEdit from "./templates/purchase/PurchaseEdit";
import PurchaseView from "./templates/purchase/PurchaseView";

import SalesEdit from "./templates/sales/SalesEdit";
import LedgerEdit from "./templates/ledger/LedgerEdit";


import CapitalEdit from "./templates/ledger/CapitalEdit";
import CapitalView from "./templates/ledger/CapitalView";

import SalesView from "./templates/sales/SalesView";

import AssetsEdit from "./templates/balance/AssetsEdit";
import AssetsView from "./templates/balance/AssetsView";

import DebitNoteEdit from "./templates/notes/DebitNoteEdit";
import DebitNoteView from "./templates/notes/DebitNoteView";

import CreditNoteEdit from "./templates/notes/CreditNoteEdit";
import CreditNoteView from "./templates/notes/CreditNoteView";

import TrialBalanceEdit from "./templates/trial/TrialBalanceEdit";
import TrialBalanceView from "./templates/trial/TrialBalanceView";

import LedgerView from "./templates/ledger/LedgerView";

import SalarySlipEdit from "./templates/salary/SalarySlipEdit";
import SalarySlipView from "./templates/salary/SalarySlipView";

import InventoryEdit from "./templates/stock/StockRegisterEdit";
import InventoryView from "./templates/stock/StockRegisterView";

import AttendanceEdit from "./templates/hr/AttendanceSheetEdit";
import AttendanceView from "./templates/hr/AttendanceSheetView";

import LiabilitiesEdit from "./templates/balance/LiabilitiesEdit";
import LiabilitiesView from "./templates/balance/LiabilitiesView";

import BalanceSheetEdit from "./templates/balance/BalanceSheetEdit";
import BalanceSheetView from "./templates/balance/BalanceSheetView";

import ContraEdit from "./templates/contra/ContraRPEdit";
import ContraView from "./templates/contra/ContraRPView";

import EmailEdit from "./templates/email/EmailEdit";
import EmailView from "./templates/email/EmailView";




const LS_KEY = "TA_ACTIVE_SESSION";

/* =======================
   ⏱ CONFIG
======================= */
const PART_A_TOTAL_QUESTIONS = 10;
const PART_A_TOTAL_TIME = 20 * 60; // 20 minutes
const PER_QUESTION_TIME = 120; // 2 minutes per question
const PART_B_TOTAL_TIME = 20 * 60;

/* =======================
   🧠 MAIN ENGINE
======================= */
export default function PurchaseSimulation({ onFinish }) {
  const navigate = useNavigate();
  const [phase, setPhase] = useState("A");
  const [index, setIndex] = useState(0);

  const [timeLeft, setTimeLeft] = useState(PER_QUESTION_TIME);
  const [partATimeLeft, setPartATimeLeft] = useState(PART_A_TOTAL_TIME);
  const [partBTimeLeft, setPartBTimeLeft] = useState(PART_B_TOTAL_TIME);

  const [selectedOption, setSelectedOption] = useState(null);
  const [reason, setReason] = useState("");
  const [docType, setDocType] = useState("");
  // ✅ Purchase document state
const [purchaseData, setPurchaseData] = useState(EMPTY_PURCHASE);
const [viewMode, setViewMode] = useState(false);

  // 🔥 OPTIONS TEXT (ADD THIS)
const QUESTIONS = [
  {
    image: "https://placehold.co/300x200?text=GST+Error",
    options: ["GST mistake", "Wrong rate", "Wrong qty", "Missing tax"]
  },
  {
    image: "https://placehold.co/300x200?text=Total+Mismatch",
    options: ["Total mismatch", "Wrong discount", "GST error", "Wrong entry"]
  },
  {
    image: "https://placehold.co/300x200?text=Wrong+Entry",
    options: ["Wrong entry", "Duplicate entry", "Missing item", "Wrong GST"]
  }
];


  const [showSaved, setShowSaved] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  /* ===== Audit ===== */
  const [testId] = useState(() => `TA-${Date.now()}`);
  const [startTime] = useState(() => new Date().toISOString());
  const [endTime, setEndTime] = useState(null);

  /* ===== Answers ===== */
  const [answers, setAnswers] = useState({});

  /* ===== Behaviour ===== */
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [behaviourLog, setBehaviourLog] = useState({
    editCount: 0,
    correctionCount: 0,
    autoSubmitCount: 0,
  });



/* =======================
   🔄 RESTORE SESSION
======================= */
useEffect(() => {
  const saved = localStorage.getItem(LS_KEY);
  if (!saved) return;

  const parsed = JSON.parse(saved);

 setPhase(parsed.phase || "A");
setIndex(parsed.index || 0);
setAnswers(parsed.answers || {});
setPurchaseData(parsed.purchaseData || EMPTY_PURCHASE);

setTimeLeft(parsed.timeLeft || PER_QUESTION_TIME);
setPartATimeLeft(parsed.partATimeLeft || PART_A_TOTAL_TIME);

setBehaviourLog(parsed.behaviourLog || {
  editCount: 0,
  correctionCount: 0,
  autoSubmitCount: 0,
});

}, []);


/* =======================
   💾 AUTO SAVE SESSION
======================= */
useEffect(() => {
  const sessionData = {
  phase,
  index,
  answers,
  purchaseData,
  behaviourLog,
  timeLeft,
  partATimeLeft
};


  localStorage.setItem(LS_KEY, JSON.stringify(sessionData));
}, [phase, index, answers, purchaseData, behaviourLog]);






  
  /* =======================
     ⏱ QUESTION TIMER
  ======================= */
  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((x) => (x > 0 ? x - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [index, phase]);

  useEffect(() => {
    if (timeLeft === 0 && phase === "A") {
      setBehaviourLog((p) => ({
        ...p,
        autoSubmitCount: p.autoSubmitCount + 1,
      }));
      moveNext(true);
    }
  }, [timeLeft, phase]);





  useEffect(() => {
  if (phase === "B" && partBTimeLeft === 0) {
    handleFinalSubmit();
  }
}, [partBTimeLeft, phase]);






  /* =======================
     ⏱ PART A MASTER TIMER
  ======================= */
  useEffect(() => {
    if (phase !== "A") return;

    const t = setInterval(() => {
      setPartATimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);

    return () => clearInterval(t);
  }, [phase]);


useEffect(() => {
  if (phase !== "B") return;

  const t = setInterval(() => {
    setPartBTimeLeft(t => (t > 0 ? t - 1 : 0));
  }, 1000);

  return () => clearInterval(t);
}, [phase]);



  /* =======================
     🔁 MOVE NEXT
  ======================= */
 const moveNext = () => {
  setSelectedOption(null);
  setReason("");
  setDocType("");
  setPurchaseData(EMPTY_PURCHASE);
  setViewMode(false);

  // 🔴 PART A
  if (phase === "A") {
    if (
      index + 1 >= PART_A_TOTAL_QUESTIONS ||
      partATimeLeft === 0
    ) {
      setPhase("B");
      setIndex(0);
      setTimeLeft(PER_QUESTION_TIME);
      return;
    }

    setIndex((i) => i + 1);
    setTimeLeft(PER_QUESTION_TIME);
    return;
  }

  // 🔴 PART B (👉 YAHI ADD KARNA THA)
  if (phase === "B") {

    if (index + 1 >= 4) {
      // 🔥 Part B complete
      handleFinalSubmit();
      return;
    }

    setIndex((i) => i + 1);
    setTimeLeft(PER_QUESTION_TIME);
    return;
  }
};

  /* =======================
     💾 SAVE ANSWER
  ======================= */
  const saveAnswer = () => {
    // 🔴 Correction mandatory
    if (phase === "A" && selectedOption === null) {
  alert("Option select karo");
  return;
}
    if (phase === "A" && !reason.trim()) {
      alert("Image/document me jo galti hai aur uska correction likhna zaroori hai");
      return;
    }
// 🔴 PART B VALIDATION
if (phase === "B") {
  if (!docType) {
    alert("Document select karo");
    return;
  }

  if (!purchaseData || Object.keys(purchaseData).length === 0) {
    alert("Document fill karo properly");
    return;
  }
}
   setAnswers((a) => ({
  ...a,
  [`${phase}-${index}`]: phase === "A"
    ? {
        type: "OBSERVATION",   // 🔥 NEW
        selectedOption,
       selectedText: QUESTIONS[index % QUESTIONS.length].options[selectedOption],
question: `Observation Question ${index + 1}`,
        reason,
        ts: Date.now(),
      }
    : {
        type: "PRACTICAL",     // 🔥 NEW
        docType,
        data: purchaseData,
        question: `Practical ${docType}`,
        ts: Date.now(),
      },
}));


    setBehaviourLog((p) => ({
      ...p,
      correctionCount: p.correctionCount + 1,
    }));
setBehaviourLog((p) => ({
  ...p,
  editCount: p.editCount + 1,
}));

    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 800);
    moveNext();
  };

  /* =======================
     🔥 FINAL SUBMIT
  ======================= */
const handleFinalSubmit = () => {

  const result = {
    partA: Object.fromEntries(
      Object.entries(answers).filter(([k]) => k.startsWith("A"))
    ),
    partB: Object.fromEntries(
      Object.entries(answers).filter(([k]) => k.startsWith("B"))
    )
  };

  console.log("🔥 PRACTICAL DATA:", result);

  localStorage.removeItem("TA_ACTIVE_SESSION");

  onFinish(result); // 🔥 MOST IMPORTANT LINE
};

  /* =======================
     LOCKED VIEW
  ======================= */
if (isSubmitted) {
  return (
    <div className="sim-root center">
      <h2>Test Submitted Successfully</h2>
      <small>Test ID: {testId}</small>

      <button
        className="save-btn"
        onClick={() => window.location.href = "/dashboard"}
      >
        Go To Dashboard
      </button>
    </div>
  );
}

  /* =======================
     UI
  ======================= */
  return (
    <div className="sim-root">

      <div className="sim-timer-box">
        ⏱ Part A Time Left: {Math.floor(partATimeLeft / 60)}:
        {String(partATimeLeft % 60).padStart(2, "0")}
        <br />
        ⏳ Question Time: {Math.floor(timeLeft / 60)}:
        {String(timeLeft % 60).padStart(2, "0")}


{phase === "B" && (
  <>
    <br />
    🧾 Part B Time Left:
    {Math.floor(partBTimeLeft / 60)}:
    {String(partBTimeLeft % 60).padStart(2, "0")}
  </>
)}



      </div>

      {showSaved && <div className="save-toast">✅ Saved</div>}

      <div className="sim-body">
        <div className="left">
          <h3>Question {index + 1}</h3>

          {phase === "A" && (
            <>
              <div className="reason-label">Select Option</div>

             {[0, 1, 2, 3].map((i) => (
  <div
    key={i}
    className={`option-row ${selectedOption === i ? "selected" : ""}`}
    onClick={() => setSelectedOption(i)}
  >
    {QUESTIONS[index % QUESTIONS.length].options[i]}
  </div>
))}

              {selectedOption !== null && (
                <>
                  <div className="reason-label">
                    Observation & Correction (Mandatory)
                  </div>

                  <textarea
                    className="reason-box"
                    placeholder="Image/document me kya galat hai aur sahi kya hona chahiye?"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />

                  <button className="save-btn" onClick={saveAnswer}>
                    Save & Next
                  </button>
                </>
              )}
            </>
          )}

       {phase === "B" && (
  <>
  <div className="reason-label">
  Select document and complete it properly
</div>
    <select
      className="dropdown"
      value={docType}
      onChange={(e) => setDocType(e.target.value)}
    >
      {/* add to dropdown */}
      <option value="">Select Document</option>    
      <option value="purchase">Purchase</option>
      <option value="capital">Capital Account</option>
      <option value="assets">Assets</option>
      <option value="debitnote">Debit Note</option>
      <option value="creditNote">Credit Note</option>
      <option value="trialBalance">Trial Balance</option>
      <option value="ledgerAccount">Ledger Account</option>
      <option value="salarySlip">Salary Slip</option>
      <option value="inventory">Inventory Stock</option>
      <option value="attendance">Attendance Sheet</option>
      <option value="liabilities">Liabilities</option>
      <option value="balancesheet">Balance Sheet</option>
      <option value="contra">Contra Voucher</option>
      <option value="sales">Sales</option>
      <option value="email">Professional Email</option>













    </select>

   <button
  className="save-btn"
  disabled={!docType}
  onClick={saveAnswer}
>
  Save & Next
</button>
    <button
      className="submit-btn"
      onClick={() => setShowSubmitConfirm(true)}
    >
      Submit Test
    </button>
  </>
)}

        </div>








{/* render to add document */}

               <div className="right">

          {phase === "A" ? (
            <div className="image-box">
              <img
  src={QUESTIONS[index % QUESTIONS.length].image}
  alt="mismatch"
  style={{ width: "100%", border: "1px solid #ccc" }}
/>
              <p>Image me jo galti hai identify karo</p>
            </div>
          ) : (
            <>
            {docType === "purchase" && (
  <>
    {viewMode ? (
      <PurchaseView data={purchaseData} />
    ) : (
      <PurchaseEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}


{docType === "capital" && (
  <>
    {viewMode ? (
      <CapitalView data={purchaseData} />
    ) : (
      <CapitalEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "assets" && (
  <>
    {viewMode ? (
      <AssetsView data={purchaseData} />
    ) : (
      <AssetsEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "debitnote" && (
  <>
    {viewMode ? (
      <DebitNoteView data={purchaseData} />
    ) : (
      <DebitNoteEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "creditNote" && (
  <>
    {viewMode ? (
      <CreditNoteView data={purchaseData} />
    ) : (
      <CreditNoteEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}


{docType === "trialBalance" && (
  <>
    {viewMode ? (
      <TrialBalanceView data={purchaseData} />
    ) : (
      <TrialBalanceEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "ledgerAccount" && (
  <>
    {viewMode ? (
      <LedgerView data={purchaseData} />
    ) : (
      <LedgerEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={() => setViewMode(v => !v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "salarySlip" && (
  <>
    {viewMode ? (
      <SalarySlipView data={purchaseData} />
    ) : (
      <SalarySlipEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "inventory" && (
  <>
    {viewMode ? (
      <InventoryView data={purchaseData} />
    ) : (
      <InventoryEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "attendance" && (
  <>
    {viewMode ? (
      <AttendanceView data={purchaseData} />
    ) : (
      <AttendanceEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}


{docType === "liabilities" && (
  <>
    {viewMode ? (
      <LiabilitiesView data={purchaseData} />
    ) : (
      <LiabilitiesEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}


{docType === "balancesheet" && (
  <>
    {viewMode ? (
      <BalanceSheetView data={purchaseData} />
    ) : (
      <BalanceSheetEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "contra" && (
  <>
    {viewMode ? (
      <ContraView data={purchaseData} />
    ) : (
      <ContraEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}


{docType === "sales" && (
  <>
    {viewMode ? (
      <SalesView data={purchaseData} />
    ) : (
      <SalesEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}

{docType === "email" && (
  <>
    {viewMode ? (
      <EmailView data={purchaseData} />
    ) : (
      <EmailEdit
        data={purchaseData}
        onChange={setPurchaseData}
      />
    )}

    <button
      className="view-btn"
      onClick={()=>setViewMode(v=>!v)}
    >
      👁 {viewMode ? "Back To Edit" : "View Full Document"}
    </button>
  </>
)}








            </>
          )}

        </div>

      {showSubmitConfirm && (
        <div className="modal-overlay">
          <div className="modal-paper">
            <h3>Confirm Submission</h3>
            <button className="save-btn" onClick={handleFinalSubmit}>
              Submit & Lock
            </button>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
