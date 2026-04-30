export function calculateFinalEvaluation({
  accuracy,
  logic,
  compliance,
  practical,
  confidence,
  errors
}) {
  const finalScore =
    accuracy * 0.3 +
    logic * 0.25 +
    compliance * 0.15 +
    practical * 0.2 +
    confidence * 0.1;

  let status = "";
  let recommendation = "";

  if (finalScore >= 80 && practical >= 70) {
    status = "Job Ready";
    recommendation = "Recommended for Accounting Assistant Role";
  } else if (finalScore >= 60) {
    status = "Semi Job Ready";
    recommendation = "Needs Minor Training";
  } else {
    status = "Needs Training";
    recommendation = "Not Ready for Job";
  }

  const errorSummary = [];

  if (errors.gst > 2) errorSummary.push("Frequent GST mistakes");
  if (errors.voucher > 2) errorSummary.push("Voucher confusion");
  if (errors.ledger > 2) errorSummary.push("Ledger issues");

  return {
    finalScore: Math.round(finalScore),
    status,
    recommendation,
    errorSummary
  };
}