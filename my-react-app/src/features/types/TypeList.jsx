// import React from 'react';
// import DataGrid from '../../components/ui/DataGrid';

// export default function TypeList({ types = [], onEdit, onDelete }) {
//   // Simple column definition for Master Data
//   const columns = [
//     { key: 'id', label: 'ID' },
//     { key: 'name', label: 'Transaction Type' }
//   ];

//   return (
//     <DataGrid 
//       data={types} 
//       columns={columns} 
//       onEdit={onEdit} 
//       onDelete={onDelete} 
//       permissionBase="page_types" // Pass the ID from your AuthContext
//     />
//   );
// }
import React from 'react';
import DataGrid from '../../components/ui/DataGrid';

export default function TypeList({ types = [], onEdit, onDelete }) {
  // Define columns here so they are easy to find and change later
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Type Name' }
  ];

  return (
    <DataGrid 
      data={types} 
      columns={columns} 
      onEdit={onEdit} 
      onDelete={onDelete} 
      permissionBase="page_types"
    />
  );
}