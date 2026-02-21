export function calculateLogic(docType, data) {

  if (docType === "purchase") return 100;
  if (docType === "sales") return 100;
  if (docType === "ledger") return 100;

  return 60;
}
