import React from 'react';

const Checkbox = ({ label, checked, onChange, id, ...props }) => {
  const uniqueId = id || `check-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <div className="form-check d-flex align-items-center" style={{ height: '24px', gap: '8px' }}>
      <input 
        type="checkbox" 
        className="form-check-input mt-0" 
        id={uniqueId}
        checked={checked}
        onChange={onChange}
        style={{ cursor: 'pointer', width: '14px', height: '14px' }}
        {...props}
      />
      <label 
        className="form-check-label fw-bold text-muted" 
        htmlFor={uniqueId}
        style={{ fontSize: '11px', cursor: 'pointer', userSelect: 'none' }}
      >
        {label}
      </label>
    </div>
  );
};

export default Checkbox;