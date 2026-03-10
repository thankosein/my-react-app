import React, { useState } from 'react';
import { TypeService } from '../../services/TypeService';
import { useService } from '../../hooks/useService';
import TypeForm from './TypeForm';
import TypeList from './TypeList';
import PermissionGate from '../../components/ui/PermissionGate';

export default function TypeManager() {
  const service = useService(TypeService);
  const types = service.getAll();

  // --- NEW: UI State for Search ---
  const [searchTerm, setSearchTerm] = useState("");
  const [editItem, setEditItem] = useState(null);

  // Apply the Domain Logic from TypeService
  const filteredTypes = TypeService.searchByName(searchTerm);

  const handleSave = (data) => {
    if (editItem) {
      service.update(editItem.id, { ...editItem, ...data });
    } else {
      const result = service.addType(data);
      if (!result.success) {
        alert(result.error);
        return;
      }
    }
    setEditItem(null);
  };

  return (
    <div className="d-flex flex-column gap-3">
      {console.log("UI is rendering these types:", filteredTypes)}
      {/* 1. Search Bar Area */}
      <div className="d-flex justify-content-end">
        <div className="input-group input-group-sm w-25">
          <span className="input-group-text bg-light border-end-0 text-secondary">Search</span>
          <input 
            type="text" 
            className="form-control border-start-0" 
            placeholder="Type Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 2. Form Section */}
      <PermissionGate permission="page_types" action="new">
        <TypeForm 
          onSave={handleSave} 
          onCancel={() => setEditItem(null)} 
          editItem={editItem} 
        />
      </PermissionGate>

      {/* 3. List Section (Passes FILTERED data) */}
      <TypeList 
        types={filteredTypes} 
        onEdit={setEditItem} 
        onDelete={service.remove} 
      />
    </div>
  );
}