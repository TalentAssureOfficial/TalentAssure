export function calculateAccuracy(docType, data) {

  // 🛑 SAFETY CHECK
  if (!data || !data.rows || data.rows.length === 0) {
    return 0;
  }

  if (docType === "purchase" || docType === "sales") {

    let correct = 0;
    let total = data.rows.length;

    data.rows.forEach(r => {
      const expected = Number(r.qty) * Number(r.rate);
      if (Number(r.amount) === expected) {
        correct++;
      }
    });

    return Math.round((correct / total) * 100);
  }

  if (docType === "ledger" || docType === "capital") {

    let correct = 0;

    data.rows.forEach(r => {
      const bal = Number(r.debit) - Number(r.credit);
      if (Number(r.balance || 0) === bal) {
        correct++;
      }
    });

    return Math.round((correct / data.rows.length) * 100);
  }

  return 50;
}
