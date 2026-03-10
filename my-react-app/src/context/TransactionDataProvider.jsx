import React from 'react';
import { TypeProvider } from './TypeContext';
import { CategoryProvider } from './CategoryContext';
import { TransactionProvider } from './TransactionContext'; // New
/**
 * GLOBAL DATA PROVIDER
 * Wraps the application in the required data contexts.
 * Order matters: TypeProvider is top-level because Categories 
 * depend on Types (Foreign Key relationship).
 */
/**
 * GLOBAL DATA PROVIDER
 * Composition order: Type -> Category -> Transaction
 */
export function TransactionDataProvider({ children }) {
  return (
    <TypeProvider>
      <CategoryProvider>
        <TransactionProvider>
          {children}
        </TransactionProvider>
      </CategoryProvider>
    </TypeProvider>
  );
}