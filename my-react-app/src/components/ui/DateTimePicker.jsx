import React from 'react';

const DateTimePicker = ({ label, value, onChange, type = "datetime-local", ...props }) => {
  return (
    <div className="mb-2 w-100">
      {label && (
        <label 
          className="d-block fw-bold text-muted mb-0" 
          style={{ fontSize: '10px' }} // Fixed height prevents misalignment
        >
          {label}
        </label>
      )}
      <input 
        type={type} // Can be "date" or "datetime-local"
        className="form-control form-control-sm rounded-0 border-secondary-subtle shadow-none"      
        style={{ height: '24px', fontSize: '11px', padding: '0 5px' }} 
        value={value || ""} 
        onChange={onChange}
        {...props}
      />
    </div>
  );
};

export default DateTimePicker;