import React from 'react';

const RadioGroup = ({ label, name, options = [], value, onChange }) => {
  return (
    <div className="mb-2 w-100">
      {label && <label className="small fw-bold text-muted d-block mb-1" style={{ fontSize: '10px' }}>{label}</label>}
      <div className="d-flex gap-3 align-items-center" style={{ height: '24px' }}>
        {options.map((opt) => (
          <div key={opt.value} className="d-flex align-items-center gap-1">
            <input 
              type="radio" 
              name={name}
              id={`${name}-${opt.value}`}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
              className="form-check-input mt-0"
              style={{ width: '13px', height: '13px' }}
            />
            <label htmlFor={`${name}-${opt.value}`} style={{ fontSize: '11px', cursor: 'pointer' }}>
              {opt.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RadioGroup;