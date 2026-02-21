

import { calculateAccuracy } from "./documentRules/accuracyEngine";
import { calculateLogic } from "./documentRules/logicEngine";
import { calculateCompliance } from "./documentRules/complianceEngine";




// src/evaluation/evaluationEngine.js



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
     👤 BEHAVIOUR INTELLIGENCE
  ============================ */

  const editPenalty = behaviour.editCount * 2;
  const tabPenalty = behaviour.tabSwitchCount * 10;
  const autoPenalty = behaviour.autoSubmitCount * 5;

  let confidenceScore = 100 - editPenalty - tabPenalty - autoPenalty;
  if (confidenceScore < 0) confidenceScore = 0;

  let pressureScore = 100 - (behaviour.autoSubmitCount * 10);
  if (pressureScore < 0) pressureScore = 0;

  /* ===========================
     ⚠ RISK LEVEL
  ============================ */

  let behaviourRisk = "LOW";

  if (behaviour.tabSwitchCount > 2 || behaviour.autoSubmitCount > 2) {
    behaviourRisk = "HIGH";
  } else if (confidenceScore < 50) {
    behaviourRisk = "MEDIUM";
  }

  /* ===========================
     🎯 FINAL RECOMMENDATION
  ============================ */

  let recommendation = "REJECT";

  if (
    foundationPct >= 50 &&
    intermediatePct >= 50 &&
    confidenceScore >= 60 &&
    pressureScore >= 60 &&
    behaviourRisk === "LOW"
  ) {
    recommendation = "HIRE";
  } else if (behaviourRisk === "HIGH") {
    recommendation = "HOLD";
  }


/* ===========================
   📄 DOCUMENT ASSESSMENT
=========================== */

const documentGroups = {};   // docType -> array of attempts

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

  const best = (field) =>
    Math.max(...attempts.map(a => a[field]));

  const worst = (field) =>
    Math.min(...attempts.map(a => a[field]));

  return {
    docType,

    average: {
      accuracy: avg("accuracy"),
      logic: avg("logic"),
      compliance: avg("compliance")
    },

    best: {
      accuracy: best("accuracy"),
      logic: best("logic"),
      compliance: best("compliance")
    },

    worst: {
      accuracy: worst("accuracy"),
      logic: worst("logic"),
      compliance: worst("compliance")
    },

    attempts: attempts.length
  };
});
const behaviourScore =
  100 -
  behaviour.editCount * 1 -
  behaviour.correctionCount * 1 -
  behaviour.tabSwitchCount * 3 -
  behaviour.autoSubmitCount * 5;

const confidence =
  behaviourScore > 70 &&
  documentScores.every(d => d.average.accuracy > 70);



// 🔎 DEV TEST MODE
console.group("🧪 TALENTASSURE ENGINE TEST");
console.log("Answers:", answers);
console.log("Behaviour:", behaviour);
console.log("Document Scores:", documentScores);
console.log("Behaviour Score:", behaviourScore);
console.log("Derived Confidence:", confidence);
console.groupEnd();




  /* ===========================
     📦 FINAL RESPONSE
  ============================ */

 return {
  scores: {
    foundationPct,
    intermediatePct,
    confidence: confidenceScore,
    pressure: pressureScore
  },
  documentScores,
  behaviourScore,
  derivedConfidence: confidence,
  behaviourRisk,
  recommendation
};

}
