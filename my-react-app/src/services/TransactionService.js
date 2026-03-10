import { createService } from './BaseService';
import { TransactionModel, validateTransaction } from '../models/Transaction';

// 'transactions' is the key for localStorage
const base = createService('transactions', []);

export const TransactionService = {
  ...base, // Inherit getAll, save, remove, update, subscribe

  // --- DOMAIN LOGIC: Add Transaction ---
  addTransaction: (rawData) => {
    // 1. Map to Model (Ensures structure and ID generation)
    const newTx = TransactionModel(rawData);

    // 2. Validate Business Rules
    const validation = validateTransaction(newTx);

    if (validation.isValid) {
      // 3. Persist via BaseService (Handles Disk Sync & UI Broadcast)
      base.save(newTx);
      return { success: true };
    }

    // 4. Return error for the UI to show
    return { success: false, error: validation.error };
  },

  // --- DOMAIN LOGIC: Search/Filter ---
  // Useful for your "Recent Activity" view
  searchByRemark: (term) => {
    const all = base.getAll();
    if (!term) return all;
    return all.filter(tx => 
      tx.remark?.toLowerCase().includes(term.toLowerCase())
    );
  },

  // --- DOMAIN LOGIC: Statistics (Bonus) ---
  // Since you're a Senior, you'll want this for your Dashboard later
  getTotals: () => {
    const all = base.getAll();
    return all.reduce((acc, tx) => acc + Number(tx.amount || 0), 0);
  }
};