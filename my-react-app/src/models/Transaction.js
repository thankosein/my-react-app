export const TransactionModel = (data = {}) => ({
  id: data.id || null,
  date: data.date || new Date().toISOString().slice(0, 16),
  typeId: data.typeId || "", // Empty string for React Select safety
  categoryIds: data.categoryIds || [],
  amount: data.amount || "",
  remark: data.remark || ""
});

export const validateTransaction = (tx) => {
  if (!tx.typeId) return { isValid: false, error: "Please select a Type (Income/Expense)." };
  if (tx.categoryIds.length === 0) return { isValid: false, error: "Please select at least one Category." };
  if (!tx.amount || tx.amount <= 0) return { isValid: false, error: "Please enter a valid amount." };
  return { isValid: true };
};