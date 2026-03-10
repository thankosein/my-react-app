export default function ConfirmDialog({ isOpen, message, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-sm modal-dialog-centered">
        <div className="modal-content rounded-0 border-0 shadow">
          <div className="modal-body p-3">
            <p className="mb-3 small">{message || "Are you sure you want to delete this?"}</p>
            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-sm btn-light border py-0 px-3" onClick={onCancel} style={{ fontSize: '12px' }}>No</button>
              <button className="btn btn-sm btn-danger py-0 px-3" onClick={onConfirm} style={{ fontSize: '12px' }}>Yes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}