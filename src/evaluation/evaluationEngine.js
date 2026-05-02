
import { calculateFinalEvaluation } from "./finalEvaluation";
import { evaluatePracticalSkills,  validateDocument } from "../utils/practicalEngine";
import { calculateAccuracy } from "./documentRules/accuracyEngine";
import { calculateLogic } from "./documentRules/logicEngine";
import { calculateCompliance } from "./documentRules/complianceEngine";



export function evaluateAttempt({ answers, behaviour, questions }) {

  /* ===========================
     🧠 KNOWLEDGE SCORING
  ============================ */

  const layerScore = { FOUNDATION: 0, INTERMEDIATE: 0 };
  const layerTotal = { FOUNDATION: 0, INTERMEDIATE: 0 };

  (questions || []).forEach(q => {
    if (q.type === "MCQ") {
      layerTotal[q.layer] += 1;
      const a = answers[q.id];
      if (a && a.selectedOption === q.correctAnswer) {
        layerScore[q.layer] += 1;
      }
    }
  });

  const foundationPct =
    layerTotal.FOUNDATION === 0
      ? 0
      : Math.round((layerScore.FOUNDATION / layerTotal.FOUNDATION) * 100);

  const intermediatePct =

    layerTotal.INTERMEDIATE === 0
      ? 0
      : Math.round((layerScore.INTERMEDIATE / layerTotal.INTERMEDIATE) * 100);
// 🔥 KNOWLEDGE SCORE (ADD HERE)
const knowledgeScore = Math.round((foundationPct + intermediatePct) / 2);
  /* ===========================
     👤 BEHAVIOUR
  ============================ */

  const behaviourScore =
  100 -
  (behaviour?.editCount || 0) * 1 -
  (behaviour?.correctionCount || 0) * 1 -
  (behaviour?.tabSwitchCount || 0) * 3 -
  (behaviour?.autoSubmitCount || 0) * 5;

    /* ===========================
   🔥 PART A + PART B SCORING
=========================== */

let partA_score = 0;
let partA_total = Object.keys(answers || {}).filter(a => answers[a]?.type === "OBSERVATION").length;

Object.values(answers || {}).forEach(ans => {
   if (!ans) return;
if (ans.type === "OBSERVATION") {

  const correctError = (ans.correctError || "").toLowerCase();
  const userReason = (ans.reason || "").toLowerCase();

if (ans.selectedOption === "YES" && ans.reason) {
  partA_score++;
} else {
  partA_score -= 0.5;
}

  if (ans.selectedOption === "NO") {
    if (!correctError) {
      partA_score++;
    }
  }
}
});

let partA_accuracy = partA_total
  ? Math.round((partA_score / partA_total) * 100)
  : 0;

  // 🔥 PRACTICAL MUST CHECK
const practicalAttempted = Object.values(answers || {}).filter(a => a && a.purchaseData).length;

if (practicalAttempted === 0) {
  return {
    finalScore: 0,
    accuracy: 0,
    logic: 0,
    confidence: 0,
    status: "FAILED (No Practical Attempt)"
  };
}
  /* ===========================
     📄 DOCUMENT SCORING
  ============================ */

  const documentGroups = {};

 Object.values(answers || {}).forEach(ans => {
  if (!ans) return;
    if (ans.purchaseData && ans.docType) {
      if (!documentGroups[ans.docType]) {
        documentGroups[ans.docType] = [];
      }

      documentGroups[ans.docType].push({
        accuracy: calculateAccuracy(ans.docType, ans.purchaseData),
        logic: calculateLogic(ans.docType, ans.purchaseData),
        compliance: calculateCompliance(ans.docType, ans.purchaseData)
      });
    }
  });

  const documentScores = Object.keys(documentGroups).map(docType => {
    const attempts = documentGroups[docType];

    const avg = (field) =>
      Math.round(
        attempts.reduce((s, a) => s + a[field], 0) / attempts.length
      );

    return {
      docType,
      average: {
        accuracy: avg("accuracy"),
        logic: avg("logic"),
        compliance: avg("compliance")
      }
    };
  });

  // 👉 overall accuracy (simple)
const accuracy = Math.round(
  (knowledgeScore * 0.4) +
  (partA_accuracy * 0.3) +
  (documentScores.length > 0
    ? documentScores.reduce((s, d) => s + d.average.accuracy, 0) / documentScores.length
    : 0) * 0.3
);

  // 👉 overall logic
  // 🔥 COMPLIANCE CALCULATION (ADD THIS HERE)
const compliance =
  documentScores.length > 0
    ? Math.round(
        documentScores.reduce((s, d) => s + d.average.compliance, 0) /
        documentScores.length
      )
    : 0;
 const logic = Math.round(
  (partA_accuracy * 0.6) +
  ((documentScores.length > 0
    ? documentScores.reduce((s, d) => s + d.average.logic, 0) / documentScores.length
    : 0) * 0.4)
);

  /* ===========================
     ⚠ RISK
  ============================ */

  let risk = "LOW";

  if (behaviourScore < 50) risk = "HIGH";
  else if (behaviourScore < 70) risk = "MEDIUM";

  /* ===========================
     📊 STABILITY
  ============================ */

  let stability = "UNSTABLE";

  if (accuracy > 80) stability = "STABLE";
  else if (accuracy > 50) stability = "MODERATE";

  /* ===========================
     💡 CONFIDENCE
  ============================ */



  /* ===========================
     🎯 FINAL RANK SCORE
  ============================ */

  

  /* ===========================
     🎯 DECISION
  ============================ */


  /* ===========================
     💡 INSIGHTS
  ============================ */

  let insights = [];

  if (accuracy < 50) insights.push("Weak calculation");
  else insights.push("Strong calculation");

  if (logic < 50) insights.push("Concept clarity issue");

  if (behaviourScore < 50) insights.push("Low integrity");

  /* ===========================
     📦 FINAL RETURN
  ============================ */
// 👉 Practical data bana rahe
// 👉 Practical data bana rahe
let allErrors = [];

const practicalResponses = Object.values(answers || {})
  .filter(a => a && a.purchaseData)
  .map(a => {
    const result = validateDocument(a.docType, a.purchaseData, a.expected);

    // 🔥 collect errors
    if (result.errors?.length) {
      allErrors.push(...result.errors);
    }

    return {
      correct: result.correct,
      topic: a.docType || "Ledger"
    };
  });

// 🔥 EMPTY PRACTICAL CHECK
if (practicalResponses.length === 0) {
  return {
    finalScore: 0,
    accuracy: 0,
    logic: 0,
    confidence: 0,
    status: "FAILED (No Practical Data)"
  };
}






// 👉 practical score nikal rahe
const practicalData = evaluatePracticalSkills(practicalResponses);
// 🔥 CONFIDENCE (correct placement)
const confidence = Math.round(
  (practicalData.practicalScore + partA_accuracy) / 2
);
const safeConfidence = confidence < 0 ? 0 : confidence;

// 🔥 FINAL rankScore (correct place)
const rankScore =
  accuracy * 0.4 +
  logic * 0.2 +
  behaviourScore * 0.25 +
  safeConfidence * 0.15;

// 🔥 DECISION (correct place)
let decision = "REJECT";

if (behaviourScore < 40) {
  decision = "REJECT (Integrity Issue)";
} else if (rankScore > 80) {
  decision = "HIRE";
} else if (rankScore > 60) {
  decision = "CONSIDER";
}
// 🔥 PRACTICAL FAIL CHECK
if (practicalData.practicalScore < 40) {
  return {
    finalScore: 30,
    accuracy: 0,
    logic: 0,
    confidence: 0,
    status: "FAILED (Weak Practical)"
  };
}

// 👉 final evaluation nikal rahe
const finalResult = calculateFinalEvaluation({
  accuracy,
  logic,
compliance,
  practical: practicalData.practicalScore,
  confidence,
errors: allErrors
});

  return {
   
  accuracy,
  logic,
  behaviour: behaviourScore,
  rankScore,
  decision,
  risk,
  stability,
  confidence: safeConfidence,
  insights,
  mistakes: [],
    errors: allErrors,

  // 🔥 NEW ADD
  finalScore: finalResult.finalScore,
  status: finalResult.status,
  recommendation: finalResult.recommendation,
  errorSummary: finalResult.errorSummary
};
}
