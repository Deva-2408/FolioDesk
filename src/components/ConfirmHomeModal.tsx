import { useEffect, useRef } from "react";
import { Home, X } from "lucide-react";

interface ConfirmHomeModalProps {
  open: boolean;
  fileCount: number;
  pageCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmHomeModal({
  open,
  fileCount,
  pageCount,
  onConfirm,
  onCancel,
}: ConfirmHomeModalProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => confirmRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-home-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Home className="h-4 w-4 text-blue-600" />
            <h2 id="confirm-home-title" className="text-base font-semibold text-slate-900">
              Return to Home?
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel returning to home"
            className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            You currently have{" "}
            <strong className="font-semibold text-slate-900">
              {fileCount} {fileCount === 1 ? "file" : "files"} ({pageCount}{" "}
              {pageCount === 1 ? "page" : "pages"})
            </strong>{" "}
            open. Returning home will close all loaded PDFs and clear unsaved edits, OCR text, and
            AI notes.
          </p>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              ref={confirmRef}
              type="button"
              onClick={onConfirm}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Return Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
