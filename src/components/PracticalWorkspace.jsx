import Purchase from "../accounting/Purchase";
import Sales from "../accounting/Sales";
import Receipt from "../accounting/Receipt";
import Payment from "../accounting/Payment";
import Contra from "../accounting/Contra";
import BalanceSheet from "../accounting/BalanceSheet";

import AttendanceSheet from "../excel/AttendanceSheet";
import SalarySlip from "../excel/SalarySlip";
import ExportInvoice from "../excel/ExportInvoice";

import AppointmentLetter from "../hr/AppointmentLetter";
import OfferLetter from "../hr/OfferLetter";

export default function PracticalWorkspace({
  role,
  category,
  mode = "skill",     // 🔐 NEW
  step = 1,           // 🔐 NEW
  onNext
}) {

  /* =======================
     🔐 PART A – SKILL GATE
     ======================= */
  if (mode === "skill") {
    if (role === "accounts" && category === "accounting") {
      return <Purchase mode="skill" onNext={onNext} />;
    }

    if (role === "accounts" && category === "excel") {
      return <AttendanceSheet mode="skill" onNext={onNext} />;
    }

    if (role === "hr") {
      return <AppointmentLetter mode="skill" onNext={onNext} />;
    }
  }

  /* =========================
     🏢 PART B – JOB SIMULATION
     ========================= */
  if (mode === "simulation") {

    // 👉 Accounts job flow
    if (role === "accounts" && category === "accounting") {
      if (step === 1) return <Purchase mode="simulation" onNext={onNext} />;
      if (step === 2) return <Sales onNext={onNext} />;
      if (step === 3) return <Receipt onNext={onNext} />;
      if (step === 4) return <Payment onNext={onNext} />;
      if (step === 5) return <BalanceSheet onNext={onNext} />;
    }

    // 👉 Excel job flow
    if (role === "accounts" && category === "excel") {
      if (step === 1) return <AttendanceSheet onNext={onNext} />;
      if (step === 2) return <SalarySlip onNext={onNext} />;
      if (step === 3) return <ExportInvoice onNext={onNext} />;
    }

    // 👉 HR job flow
    if (role === "hr") {
      if (step === 1) return <AppointmentLetter onNext={onNext} />;
      if (step === 2) return <OfferLetter onNext={onNext} />;
    }
  }

  return <p>Invalid Selection</p>;
}
