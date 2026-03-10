import React from 'react';
import { useTransactions } from '../context/TransactionContext';
import TransactionManager from '../features/transactions/TransactionManager';

export default function TransactionPage() {
  const { transactions, saveTx, deleteTx } = useTransactions();

  return (
    <div className="p-2">
      <header className="mb-3 border-bottom pb-1">
        <h6 className="text-uppercase fw-bold text-secondary mb-0" style={{ fontSize: '11px' }}>
          Transaction Ledger
        </h6>
      </header>
      
      <TransactionManager 
        transactions={transactions} 
        onSave={saveTx} 
        onDelete={deleteTx} 
      />
    </div>
  );
}