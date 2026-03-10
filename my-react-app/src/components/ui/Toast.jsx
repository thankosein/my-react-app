import { X, Info, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Toast({ message, type = 'info', onClose }) {
  const bgClass = {
    info: 'bg-info-subtle text-info-emphasis border-info',
    success: 'bg-success-subtle text-success-emphasis border-success',
    error: 'bg-danger-subtle text-danger-emphasis border-danger'
  }[type];

  const Icon = {
    info: Info,
    success: CheckCircle,
    error: AlertTriangle
  }[type];

  return (
    <div className={`d-flex align-items-center border px-2 py-1 shadow-sm rounded-0 ${bgClass}`} 
         style={{ position: 'fixed', top: '10px', right: '10px', zzIndex: 1050, minWidth: '200px', height: '32px' }}>
      <Icon size={16} className="me-2" />
      <span style={{ fontSize: '12px', flexGrow: 1 }}>{message}</span>
      <X size={14} className="cursor-pointer opacity-50 ms-2" onClick={onClose} />
    </div>
  );
}