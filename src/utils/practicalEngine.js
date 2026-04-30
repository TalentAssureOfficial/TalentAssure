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

  const percentage = (score / total) * 100;

  return {
    practicalScore: Math.round(percentage),
    errors
  };
}