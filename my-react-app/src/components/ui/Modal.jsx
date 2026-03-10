import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ title, isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
         style={{ zIndex: 2000, backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="bg-white shadow-lg border rounded-0" style={{ width: '90%', maxWidth: '600px' }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center p-2 border-bottom bg-light">
          <span className="fw-bold small text-uppercase text-secondary" style={{ fontSize: '11px' }}>{title}</span>
          <X size={16} style={{ cursor: 'pointer' }} onClick={onClose} />
        </div>
        {/* Body */}
        <div className="p-3">
          {children}
        </div>
      </div>
    </div>
  );
}