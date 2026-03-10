export default function Select({ label, value, onChange, options = [], ...props }) {
  const safeValue = value === null || value === undefined ? "" : value;
  return (
    <div className="mb-2 w-100">
      {label && <label className="d-block fw-bold text-muted mb-0" style={{ fontSize: '10px' }}>{label}</label>}
      <select 
        className="form-select form-select-sm rounded-0 shadow-none border-secondary-subtle"         
        style={{ height: '24px', fontSize: '11px', padding: '0 5px', lineHeight: '1' }} // Enforced height
        value={safeValue}
        onChange={onChange}
        {...props}
      >
        <option value="" disabled>-- Select --</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>{opt.name}</option>
        ))}
      </select>
    </div>
  );
}