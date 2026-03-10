export default function Button({ children, variant = 'primary', onClick, type = 'button', style }) {
  const btnClass = `btn btn-sm btn-${variant} rounded-0 d-flex align-items-center justify-content-center px-2`;
  
  return (
    <button type={type} className={btnClass} onClick={onClick} style={{ height: '24px', fontSize: '12px', ...style }}>
      {children}
    </button>
  );
}