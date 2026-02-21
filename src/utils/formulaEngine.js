// src/utils/formulaEngine.js
// PURE LOGIC FILE (NO JSX)

// ================= GST INVOICE CALC =================
export function calculateInvoice(items, gstRate = 18) {
  let subtotal = 0;

  items.forEach((item) => {
    const qty = Number(item.qty) || 0;
    const price = Number(item.price) || 0;
    subtotal += qty * price;
  });

  const gstAmount = (subtotal * gstRate) / 100;

  return {
    subtotal,
    cgst: gstAmount / 2,
    sgst: gstAmount / 2,
    total: subtotal + gstAmount,
  };
}

// ================= PROFIT / LOSS =================
export function calculateProfitLoss(sales, purchase, expenses) {
  return Number(sales) - Number(purchase) - Number(expenses);
}

// ================= SAFE NUMBER =================
export function safeNumber(val) {
  const n = Number(val);
  return isNaN(n) ? 0 : n;
}
