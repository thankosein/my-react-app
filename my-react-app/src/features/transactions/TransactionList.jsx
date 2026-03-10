import React from 'react';
import DataGrid from '../../components/ui/DataGrid';
import { CategoryService } from '../../services/CategoryService';
import { useService } from '../../hooks/useService';

export default function TransactionList({ transactions = [], onEdit, onDelete }) {
  // 1. Subscribe to CategoryService to resolve Category IDs to Names
  const catService = useService(CategoryService);
  const categories = catService.getAll();

  // 2. Transform data for display (The "Join" logic)
  const displayData = transactions.map(tx => {
    // Standardize IDs to Numbers to prevent string/number mismatch
    const categoryDisplay = (tx.categoryIds || [])
      .map(id => categories.find(c => Number(c.id) === Number(id))?.name)
      .filter(Boolean) // Remove any nulls if a category was deleted
      .join(', ');

    return {
      ...tx,
      categoryDisplay: categoryDisplay || 'No Category',
      // Format amount for a cleaner UI
      amountDisplay: tx.amount ? Number(tx.amount).toLocaleString() : '0'
    };
  });

  // 3. Define Columns for the DataGrid
  const columns = [
    { key: 'date', label: 'Date/Time' },
    { key: 'categoryDisplay', label: 'Categories' },
    { key: 'amountDisplay', label: 'Amount', align: 'right' },
    { key: 'remark', label: 'Remark' }
  ];

  return (
    <DataGrid 
      data={displayData} 
      columns={columns} 
      onEdit={onEdit}
      onDelete={onDelete} 
      permissionBase="page_transactions" 
    />
  );
}