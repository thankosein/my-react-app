import React, { useState, useEffect } from 'react';
import { Save, Plus, X } from 'lucide-react';

export default function CategoryForm({ onSave, onCancel, editItem, types = [] }) {
  const [name, setName] = useState('');
  const [typeId, setTypeId] = useState('');

  // Sync internal state when editItem changes
  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setTypeId(editItem.typeId || '');
    } else {
      setName('');
      setTypeId('');
    }
  }, [editItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic UI Validation
    if (!typeId) return alert("Please select a Type (Income/Expense)");
    if (!name.trim()) return alert("Category Name cannot be empty");

    // Pass raw data to Manager -> Service
    onSave({ 
      name: name.trim(), 
      typeId: Number(typeId) 
    });

    if (!editItem) {
      setName('');
      setTypeId('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-1 border bg-light d-flex gap-1 align-items-center mb-1">
      {/* Type Dropdown (Relational Data) */}
      <select 
        className="form-select form-select-sm rounded-0 w-auto" 
        style={{ height: '24px', fontSize: '11px', padding: '0 5px' }}
        value={typeId} 
        onChange={e => setTypeId(e.target.value)}
      >
        <option value="">-- Type --</option>
        {types.map(t => (
          <option key={t.id} value={t.id}>{t.name}</option>
        ))}
      </select>

      {/* Category Name Input */}
      <input 
        className="form-control form-control-sm rounded-0 flex-grow-1" 
        style={{ height: '24px', fontSize: '12px' }}
        value={name} 
        onChange={e => setName(e.target.value)}
        placeholder="Category Name (e.g. Salary, Food...)"
      />

      {/* Action Buttons */}
      <button type="submit" className="btn btn-sm btn-primary rounded-0 py-0 px-2" style={{ height: '24px' }}>
        {editItem ? <Save size={14}/> : <Plus size={14}/>}
      </button>

      {editItem && (
        <button type="button" className="btn btn-sm btn-outline-secondary rounded-0 py-0 px-2" style={{ height: '24px' }} onClick={onCancel}>
          <X size={14}/>
        </button>
      )}
    </form>
  );
}