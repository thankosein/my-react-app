import React, { useState, useEffect } from 'react';
import { Save, Plus, X } from 'lucide-react';

export default function CityForm({ onSave, onCancel, editItem }) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (editItem) setName(editItem.name);
    else setName('');
  }, [editItem]);

  const handleSave = () => {
    // SENIOR TIP: Don't validate here. Let the Service handle it 
    // to ensure consistency across all 100 modules.
    if (!name.trim()) return alert("City name is required.");

    // Just send the raw data up to the Manager
    onSave({ name }); 
    setName('');
  };

  return (
    <div className="p-1 border bg-light d-flex gap-1 mb-1">
      <input 
        className="form-control form-control-sm rounded-0 flex-grow-1" 
        style={{ height: '24px', fontSize: '12px', padding: '2px 5px' }}
        value={name} 
        onChange={e => setName(e.target.value)}
        placeholder="New City (e.g. Singapore, Yangon)..."
        onKeyDown={(e) => e.key === 'Enter' && handleSave()} // UX: Save on Enter
      />
      
      <button 
        type="button" 
        className="btn btn-sm btn-primary rounded-0 py-0 px-2" 
        style={{ height: '24px' }} 
        onClick={handleSave}
      >
        {editItem ? <Save size={14}/> : <Plus size={14}/>}
      </button>

      {editItem && (
        <button 
          type="button" 
          className="btn btn-sm btn-outline-secondary rounded-0 py-0 px-2" 
          style={{ height: '24px' }} 
          onClick={onCancel}
        >
          <X size={14}/>
        </button>
      )}
    </div>
  );
}