import React, { useState } from 'react';
import { CategoryService } from '../../services/CategoryService';
import { TypeService } from '../../services/TypeService';
import { useService } from '../../hooks/useService';
import CategoryForm from './CategoryForm';
import CategoryList from './CategoryList';
import PermissionGate from '../../components/ui/PermissionGate';

export default function CategoryManager() {
  // 1. Subscribe to Services
  const catService = useService(CategoryService);
  const typeService = useService(TypeService);

  // 2. Local UI State
  const [editItem, setEditItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // 3. Get and Filter Data
  const categories = catService.getAll();
  const types = typeService.getAll();
  const filteredCategories = CategoryService.searchByName(searchTerm);

  const handleSave = (formData) => {
    if (editItem) {
      catService.update(editItem.id, formData);
    } else {
      const result = catService.addCategory(formData);
      if (!result.success) return alert(result.error);
    }
    setEditItem(null);
  };

  return (
    <div className="d-flex flex-column gap-2">
      {/* Search Header */}
      <div className="d-flex justify-content-between align-items-center mb-1">
        <h6 className="mb-0 text-secondary">Categories</h6>
        <div className="input-group input-group-sm w-25">
          <input 
            className="form-control" 
            placeholder="Search..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Form Section */}
      <PermissionGate permission="page_categories" action="new">
        <CategoryForm 
          onSave={handleSave} 
          onCancel={() => setEditItem(null)} 
          editItem={editItem} 
          types={types} 
        />
      </PermissionGate>

      {/* List Section */}
      <CategoryList 
        categories={filteredCategories} 
        types={types} 
        onEdit={setEditItem} 
        onDelete={catService.remove} 
      />
    </div>
  );
}