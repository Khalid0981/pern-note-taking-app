import { useEffect } from "react";
import { AlertTriangleIcon } from "lucide-react";

const ConfirmModal = ({
  isOpen,
  title = "Confirm action",
  message,
  confirmText = "Delete",
  cancelText = "Cancel",
  loading = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !loading) {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, loading, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal modal-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="modal-box">
        <div className="flex items-start gap-3">
          <div className="rounded-full bg-error/15 p-2 text-error shrink-0">
            <AlertTriangleIcon className="size-5" />
          </div>
          <div className="space-y-1">
            <h3 id="confirm-modal-title" className="font-bold text-lg">
              {title}
            </h3>
            <p className="text-sm text-base-content/75">{message}</p>
          </div>
        </div>

        <div className="modal-action">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>
          <button
            type="button"
            className="btn btn-error"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Deleting..." : confirmText}
          </button>
        </div>
      </div>
      <div
        className="modal-backdrop bg-black/50"
        onClick={() => {
          if (!loading) onCancel();
        }}
      />
    </div>
  );
};

export default ConfirmModal;
