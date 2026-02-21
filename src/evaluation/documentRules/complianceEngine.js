export function calculateCompliance(docType) {
  if (docType === "purchase") return 100;
  if (docType === "sales") return 100;
  if (docType === "ledger") return 100;
  if (docType === "capital") return 100;

  return 70;
}
