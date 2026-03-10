import React from 'react';
import DataGrid from '../../components/ui/DataGrid';

export default function CityList({ cities = [], onEdit, onDelete }) {
  // Define columns here so they are easy to find and change later
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'City Name' }
  ];

  return (
    <DataGrid 
      data={cities} 
      columns={columns} 
      onEdit={onEdit} 
      onDelete={onDelete} 
      permissionBase="page_cities"
    />
  );
}