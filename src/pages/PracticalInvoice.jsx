import { useState } from "react";
import "../styles/TestEngine.css";


export default function PracticalInvoice({ onFinish }) {
  const [step, setStep] = useState("A");

  return (
    <div className="ta-practical">
      {/* LEFT SIDE – CONTEXT */}
      <div className="ta-left">
        <h3>Work Order #TA-017</h3>
        <p><b>Company:</b> Shree Ganesh Traders</p>
        <p><b>Supplier:</b> Raj Enterprises</p>
        <p>
          You have received a purchase invoice.  
          Verify the details and proceed as per company process.
        </p>

        <p style={{ marginTop: 16, color: "#aaa", fontSize: 14 }}>
          Note: This task evaluates judgement, risk awareness and work discipline.
        </p>
      </div>

      {/* RIGHT SIDE – ACTION */}
      <div className="ta-right">
        {step === "A" && (
          <>
            <h3>Part A – Decision Making</h3>
            <p>
              Invoice GST amount does not clearly match quantity × rate.
              What will you do?
            </p>

            <button onClick={() => setStep("B")}>
              Correct GST and proceed
            </button>

            <button onClick={() => alert("⚠️ High Risk: Ignoring discrepancy")}>
              Ignore and pass invoice
            </button>

            <button onClick={() => setStep("B")}>
              Escalate to senior with note
            </button>
          </>
        )}

        {step === "B" && (
          <>
            <h3>Part B – Practical Execution</h3>

            <input placeholder="Supplier Name" />
            <input placeholder="Invoice Number" />
            <input placeholder="GST %" />

            <button onClick={onFinish}>
              Submit Practical Task
            </button>
          </>
        )}
      </div>
    </div>
  );
}
