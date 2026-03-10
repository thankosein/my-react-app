import React from 'react';
import DataGrid from '../../components/ui/DataGrid';

export default function CategoryList({ categories = [], types = [], onEdit, onDelete }) {
  
  // Logic: Map through categories and find the corresponding Type object
  const displayData = categories.map(cat => {
    const parentType = types.find(t => Number(t.id) === Number(cat.typeId));
    return {
      ...cat,
      typeName: parentType ? parentType.name : 'Unknown'
    };
  });

  const columns = [
    { key: 'typeName', label: 'Type' },
    { key: 'name', label: 'Category Name' }
  ];

  return (
    <DataGrid 
      data={displayData} 
      columns={columns} 
      onEdit={onEdit} 
      onDelete={onDelete} 
      permissionBase="page_categories" 
    />
  );
}