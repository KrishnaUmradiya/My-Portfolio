import { X } from "lucide-react";
import "./Modal.css";

export default function Modal({ open, onClose, children, className = "" }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className={`modal-panel ${className}`} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={19} />
        </button>
        {children}
      </div>
    </div>
  );
}
