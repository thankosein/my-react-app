// import React from 'react';
// import { useTypes } from '../context/TypeContext';
// import TypeManagement from '../features/types/TypeManager';

// export default function TypePage() {
//   const { types, saveType, deleteType } = useTypes();

//   return (
//     <div className="p-2">
//       <h6 className="text-uppercase fw-bold text-secondary mb-2" style={{ fontSize: '11px' }}>
//         System Configuration  Transaction Types
//       </h6>
//       <TypeManagement 
//         types={types} 
//         onSave={saveType} 
//         onDelete={deleteType} 
//       />
//     </div>
//   );
// }

import React from 'react';
import TypeManager from '../features/types/TypeManager';

export default function TypePage() {
  return (
    <section>
      <div className="mb-4">
        <h1 className="h2">Geography Management</h1>
        <p className="text-muted">Manage cities and regional data</p>
      </div>
      
      <TypeManager />
    </section>
  );
}