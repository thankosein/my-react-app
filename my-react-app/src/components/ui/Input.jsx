export default function Input({ label, value, onChange, placeholder, type = "text", ...props }) {
  return (
    <div className="mb-2 w-100"> {/* Added mb-2 to align with others */}
      {label && <label className="d-block fw-bold text-muted mb-0" style={{ fontSize: '10px' }}>{label}</label>}
      <input
        type={type}
        className="form-control form-control-sm rounded-0 border-secondary-subtle shadow-none"
        style={{ height: '24px', fontSize: '11px', padding: '0 5px' }} 
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
}