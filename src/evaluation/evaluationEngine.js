

import { calculateAccuracy } from "./documentRules/accuracyEngine";
import { calculateLogic } from "./documentRules/logicEngine";
import { calculateCompliance } from "./documentRules/complianceEngine";

export function evaluateAttempt({ answers, behaviour, questions }) {

  /* ===========================
     🧠 KNOWLEDGE SCORING
  ============================ */

  const layerScore = { FOUNDATION: 0, INTERMEDIATE: 0 };
  const layerTotal = { FOUNDATION: 0, INTERMEDIATE: 0 };

  questions.forEach(q => {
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

  /* ===========================
     👤 BEHAVIOUR
  ============================ */

  const behaviourScore =
    100 -
    behaviour.editCount * 1 -
    behaviour.correctionCount * 1 -
    behaviour.tabSwitchCount * 3 -
    behaviour.autoSubmitCount * 5;

  /* ===========================
     📄 DOCUMENT SCORING
  ============================ */

  const documentGroups = {};

  Object.values(answers).forEach(ans => {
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
  const accuracy =
    documentScores.length > 0
      ? Math.round(
          documentScores.reduce((s, d) => s + d.average.accuracy, 0) /
            documentScores.length
        )
      : 0;

  // 👉 overall logic
  const logic =
    documentScores.length > 0
      ? Math.round(
          documentScores.reduce((s, d) => s + d.average.logic, 0) /
            documentScores.length
        )
      : 0;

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

  let confidence =
    100 -
    (behaviour.correctionCount || 0) * 2 -
    (behaviour.editCount || 0) * 1;

  if (confidence < 0) confidence = 0;

  /* ===========================
     🎯 FINAL RANK SCORE
  ============================ */

  const rankScore =
    accuracy * 0.4 +
    logic * 0.2 +
    behaviourScore * 0.25 +
    confidence * 0.15;

  /* ===========================
     🎯 DECISION
  ============================ */

  let decision = "REJECT";

  if (behaviourScore < 40) {
    decision = "REJECT (Integrity Issue)";
  } else if (rankScore > 80) {
    decision = "HIRE";
  } else if (rankScore > 60) {
    decision = "CONSIDER";
  }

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

  return {
    accuracy,
    logic,
    behaviour: behaviourScore,
    rankScore,

    decision,

    // 🔥 NEW FIELDS (UI ke liye)
    risk,
    stability,
    confidence,

    insights,
     mistakes: []
  };
}