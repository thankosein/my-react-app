import { createContext, useContext, useState } from 'react';
import { crudOperations } from './BaseLogic';

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const { save: saveTx, remove: deleteTx } = crudOperations(transactions, setTransactions);

  return (
    <TransactionContext.Provider value={{ transactions, saveTx, deleteTx }}>
      {children}
    </TransactionContext.Provider>
  );
}
export const useTransactions = () => useContext(TransactionContext);