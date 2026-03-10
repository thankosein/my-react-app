import React, { useState } from 'react';
import { CityService } from '../../services/CityService';
import { useService } from '../../hooks/useService';
import CityForm from './CityForm';
import CityList from './CityList';
import PermissionGate from '../../components/ui/PermissionGate';

export default function CityManager() {
  const service = useService(CityService);
  const cities = service.getAll();

  // --- NEW: UI State for Search ---
  const [searchTerm, setSearchTerm] = useState("");
  const [editItem, setEditItem] = useState(null);

  // Apply the Domain Logic from CityService
  const filteredCities = CityService.searchByName(searchTerm);

  const handleSave = (data) => {
    if (editItem) {
      service.update(editItem.id, { ...editItem, ...data });
    } else {
      const result = service.addCity(data);
      if (!result.success) {
        alert(result.error);
        return;
      }
    }
    setEditItem(null);
  };

  return (
    <div className="d-flex flex-column gap-3">
      {/* 1. Search Bar Area */}
      <div className="d-flex justify-content-end">
        <div className="input-group input-group-sm w-25">
          <span className="input-group-text bg-light border-end-0 text-secondary">Search</span>
          <input 
            type="text" 
            className="form-control border-start-0" 
            placeholder="City Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 2. Form Section */}
      <PermissionGate permission="page_cities" action="new">
        <CityForm 
          onSave={handleSave} 
          onCancel={() => setEditItem(null)} 
          editItem={editItem} 
        />
      </PermissionGate>

      {/* 3. List Section (Passes FILTERED data) */}
      <CityList 
        cities={filteredCities} 
        onEdit={setEditItem} 
        onDelete={service.remove} 
      />
    </div>
  );
}