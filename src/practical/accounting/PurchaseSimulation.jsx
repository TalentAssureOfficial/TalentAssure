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
export default function PurchaseSimulation({ partAQuestions, partBQuestions, onFinish }) {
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

  // 🔥 OPTIONS TEXT (ADD THIS)F
const QUESTIONS = partAQuestions || [];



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
// 🔥 SESSION RESET (VERY IMPORTANT)
useEffect(() => {
  localStorage.removeItem("TA_ACTIVE_SESSION");
}, []);
useEffect(() => {
  const saved = localStorage.getItem(LS_KEY);
  if (!saved) return;

  const parsed = JSON.parse(saved);

 setPhase("A");
setIndex(0);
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
      (index + 1 >= PART_A_TOTAL_QUESTIONS)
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

    if (index >= partBQuestions.length - 1) {
  setShowSubmitConfirm(true);   // 🔥 popup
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
   if (phase === "A" && !selectedOption) {
  alert("YES ya NO select karo");
  return;
}

if (phase === "A" && selectedOption === "YES" && !reason.trim()) {
  alert("Correction likhna compulsory hai");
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
      selectedText: selectedOption,
question: QUESTIONS[index]?.question || "",
        reason,
        ts: Date.now(),
      }
    : {
       type: "PRACTICAL",
docType,
purchaseData: purchaseData,   // 🔥 fixed
expected: partBQuestions[index]?.expected || {}, // 🔥 ADD THIS
        question: `Practical ${docType}`,
        ts: Date.now(),
      },
}));


   setBehaviourLog((p) => ({
  ...p,
  correctionCount: p.correctionCount + 1,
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
 
 // 🔥 PART A SAFETY GUARD (यहीं paste करना है)
if (phase === "A" && (!QUESTIONS.length || !QUESTIONS[index])) {
  return <div>Loading Part A...</div>;
}
 // 🔥 PART B SAFETY GUARD (ADD THIS)
if (phase === "B" && (!partBQuestions || !partBQuestions[index])) {
  return <div>Loading Part B...</div>;
}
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
         <p style={{ marginTop: "10px", fontSize: "16px" }}>
          {/* 🔥 EXPECTED DATA SHOW */}
{phase === "B" && partBQuestions[index]?.expected && (
  <div style={{
    background: "#111",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "6px",
    color: "#0f0",
    fontSize: "12px"
  }}>
    <b>Expected Data:</b>
    <pre>
      {JSON.stringify(partBQuestions[index].expected, null, 2)}
    </pre>
  </div>
)}
  {phase === "A"
    ? (QUESTIONS[index]?.question || "Is there any mistake in this document?")
    : (partBQuestions[index]?.question 
  || partBQuestions[index]?.task 
  || "Complete the document properly")}
</p>
          {phase === "A" && (
            <>
              <div className="reason-label">Select Option</div>
<div
  className={`option-row ${selectedOption === "YES" ? "selected" : ""}`}
  onClick={() => setSelectedOption("YES")}
>
  YES (Mistake Exists)
</div>



{/* NO OPTION */}
<div
  className={`option-row ${selectedOption === "NO" ? "selected" : ""}`}
  onClick={() => {
    setSelectedOption("NO");

    // 🔥 save answer
    setAnswers(prev => ({
      ...prev,
      [`${phase}-${index}`]: {
        type: "OBSERVATION",
        selectedOption: "NO",
        selectedText: "NO",
        question: QUESTIONS[index]?.question || "",
        reason: "",
        ts: Date.now(),
      },
    }));

    moveNext(); // 🔥 direct next
  }}
>
  NO (No Mistake)
</div>

{/* ONLY YES → reason box */}
{selectedOption === "YES" && (
  <>
    <div className="reason-label">
      Observation & Correction (Mandatory)
    </div>

    <textarea
      className="reason-box"
      placeholder="Kya galat hai aur sahi kya hona chahiye?"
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
  Choose document type and fill based on expected data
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
  <div className="document-box">

    <h4>📄 Document</h4>

    <pre style={{
      background:"#111",
      padding:"15px",
      borderRadius:"8px",
      color:"#0f0",
      fontSize:"12px"
    }}>
      {JSON.stringify(QUESTIONS[index]?.document, null, 2)}
    </pre>

    <p style={{marginTop:"10px"}}>
      Identify the mistake in this document
    </p>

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
