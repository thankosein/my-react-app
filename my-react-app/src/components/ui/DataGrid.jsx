import { useState } from 'react';
import { Pencil, Trash2, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';
import PermissionGate from './PermissionGate';
export default function DataGrid({ 
  data = [], 
  columns = [], 
  onEdit, 
  onDelete, 
  pageSize = 10 ,
  permissionBase
}) {
  const [confirmId, setConfirmId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(data.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = data.slice(startIndex, startIndex + pageSize);

  // --- Determine if "Actions" should show ---
  const showActions = !!onEdit || !!onDelete;

  return (
    <div className="border rounded-0 bg-white">
      {/* --- Compact Pagination Footer --- */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-between align-items-center px-2 py-1 border-top bg-light" style={{ height: '28px' }}>
          <span className="text-secondary" style={{ fontSize: '10px' }}>
            Showing {startIndex + 1} to {Math.min(startIndex + pageSize, data.length)} of {data.length}
          </span>
          <div className="d-flex gap-1">
            <button 
              className="btn btn-xs btn-outline-secondary py-0 px-1 d-flex align-items-center"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              <ChevronLeft size={12} />
            </button>
            <span className="px-2" style={{ fontSize: '11px' }}>{currentPage} / {totalPages}</span>
            <button 
              className="btn btn-xs btn-outline-secondary py-0 px-1 d-flex align-items-center"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              <ChevronRight size={12} />
            </button>
          </div>
        </div>
      )}
      <div className="table-responsive">
        <table className="table table-sm table-hover table-bordered mb-0" style={{ fontSize: '12px' }}>
          <thead className="table-light">
            <tr>
              {columns.map(col => (
                <th key={col.key} className="py-1 px-2 text-uppercase text-secondary" style={{ fontSize: '10px' }}>
                  {col.label}
                </th>
              ))}
              {showActions && <th className="py-1 px-2 text-center" style={{ width: '80px' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {currentData.length > 0 ? currentData.map((item) => (
              <tr key={item.id} className={confirmId === item.id ? 'table-danger-subtle' : ''}>
                {columns.map(col => (
                  <td key={col.key} className="py-0 px-2 align-middle text-dark text-truncate" style={{ maxWidth: '200px' }}>
                    {item[col.key]}
                  </td>
                ))}
                
                {showActions && (
                  <td className="py-0 px-2 text-center align-middle">
                    {confirmId === item.id ? (
                      <div className="d-flex gap-2 justify-content-center align-items-center" style={{ height: '24px' }}>
                        <Check size={14} className="text-success cursor-pointer" onClick={() => { onDelete(item.id); setConfirmId(null); }} />
                        <X size={14} className="text-secondary cursor-pointer" onClick={() => setConfirmId(null)} />
                      </div>
                    ) : (
                      <div className="d-flex gap-3 justify-content-center align-items-center" style={{ height: '24px' }}>
                        
                        {/* WRAP EDIT ICON */}
                        {onEdit && (
                          <PermissionGate permission={permissionBase} action="edit" showModal={true}>
                             <Pencil size={13} className="text-secondary cursor-pointer" onClick={() => onEdit(item)} />
                          </PermissionGate>
                        )}

                        {/* WRAP DELETE ICON */}
                        {onDelete && (
                          <PermissionGate permission={permissionBase} action="del" showModal={true}>
                             <Trash2 size={13} className="text-secondary cursor-pointer" onClick={() => setConfirmId(item.id)} />
                          </PermissionGate>
                        )}

                      </div>
                    )}
                  </td>
                )}
              </tr>
            )) : (
              <tr>
                <td colSpan={columns.length + (showActions ? 1 : 0)} className="text-center py-2 text-muted">No records found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
    </div>
  );
}