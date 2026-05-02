export function validateDocument(docType, userData, expected) {
  if (!userData || !expected) return { correct: false, errors: ["No data"] };

  let errors = [];

  switch (docType) {

    case "purchase":

      const amount =
        userData?.rows?.reduce(
          (s, r) => s + Number(r.qty || 0) * Number(r.rate || 0),
          0
        );

      const gstRate = Number(userData?.rows?.[0]?.tax || 0);
      const gst = Math.round((amount * gstRate) / 100);
      const total = amount + gst;

      if (amount !== Number(expected.amount)) {
        errors.push(`Amount गलत (Expected: ${expected.amount}, मिला: ${amount})`);
      }

      if (gst !== Number(expected.gst)) {
        errors.push(`GST गलत (Expected: ${expected.gst}, मिला: ${gst})`);
      }

      if (total !== Number(expected.total)) {
        errors.push(`Total गलत (Expected: ${expected.total}, मिला: ${total})`);
      }

      return {
        correct: errors.length === 0,
        errors
      };

    default:
      return { correct: false, errors: ["Unknown document"] };
  }
}
export function evaluatePracticalSkills(responses) {
  let score = 0;
  let total = 0;

  let errors = {
    gst: 0,
    voucher: 0,
    ledger: 0
  };

  responses.forEach((q) => {
    total++;

    if (q.correct) {
      score++;
    } else {
      if (q.topic === "GST") errors.gst++;
      if (q.topic === "Voucher") errors.voucher++;
      if (q.topic === "Ledger") errors.ledger++;
    }
  });

  const percentage = total ? (score / total) * 100 : 0;

  return {
    practicalScore: Math.round(percentage),
    errors
  };
}