// import React, { useState, useEffect } from 'react';
// import { Save, Plus, X } from 'lucide-react';
// import { TypeModel, validateType } from '../../models/Type';

// export default function TypeForm({ onSave, onCancel, editItem }) {
//   const [name, setName] = useState('');

//   useEffect(() => {
//     if (editItem) setName(editItem.name);
//     else setName('');
//   }, [editItem]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const newType = TypeModel({ id: editItem?.id, name });
//     const { isValid, error } = validateType(newType);
    
//     if (!isValid) return alert(error);

//     onSave(newType);
//     setName('');
//   };

//   const handleSave = () => {
//     // 1. Manually construct the model
//     const newType = TypeModel({ id: editItem?.id, name });
    
//     // 2. Validate
//     const { isValid, error } = validateType(newType);
//     if (!isValid) return alert(error);

//     // 3. Persist and Reset
//     onSave(newType);
//     setName('');
//   };

//   return (
//     // <form onSubmit={handleSubmit} className="p-1 border bg-light d-flex gap-1 mb-1">
//     <div className="p-1 border bg-light d-flex gap-1 mb-1"> {/* Changed from <form> to <div> */}
//       <input 
//         className="form-control form-control-sm rounded-0 flex-grow-1" 
//         style={{ height: '24px', fontSize: '12px', padding: '2px 5px' }}
//         value={name} 
//         onChange={e => setName(e.target.value)}
//         placeholder="New Type (e.g. Income, Expense)..."
//       />
//       <button type="button" className="btn btn-sm btn-primary rounded-0 py-0 px-2" style={{ height: '24px' }} onClick={handleSave}>
//         {editItem ? <Save size={14}/> : <Plus size={14}/>}
//       </button>
//       {editItem && (
//         <button type="button" className="btn btn-sm btn-outline-secondary rounded-0 py-0 px-2" style={{ height: '24px' }} onClick={onCancel}>
//           <X size={14}/>
//         </button>
//       )}
//     </div>
//   );
// }


import React, { useState, useEffect } from 'react';
import { Save, Plus, X } from 'lucide-react';

export default function TypeForm({ onSave, onCancel, editItem }) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (editItem) setName(editItem.name);
    else setName('');
  }, [editItem]);

  const handleSave = () => {
    // SENIOR TIP: Don't validate here. Let the Service handle it 
    // to ensure consistency across all 100 modules.
    if (!name.trim()) return alert("Name is required.");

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
        placeholder="New Type (e.g. Income, Expense)..."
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