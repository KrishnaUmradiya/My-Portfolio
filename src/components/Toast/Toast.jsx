import { CheckCircle2 } from "lucide-react";
import "./Toast.css";

export default function Toast({ message, visible }) {
  return (
    <div className={`toast ${visible ? "show" : ""}`} role="status" aria-live="polite">
      <CheckCircle2 size={18} />
      <span>{message}</span>
    </div>
  );
}
