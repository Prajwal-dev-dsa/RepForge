import { useToast } from '../../hooks/useToast';

const TOAST_STYLES = {
  success: 'border-secondary/50 bg-surface-container text-secondary',
  error: 'border-rf-danger/50 bg-surface-container text-rf-danger',
  warning: 'border-rf-warning/50 bg-surface-container text-rf-warning',
  info: 'border-primary-container/50 bg-surface-container text-primary-container',
};

const TOAST_ICONS = {
  success: 'check_circle',
  error: 'error',
  warning: 'warning',
  info: 'info',
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-[0_12px_32px_rgba(0,0,0,0.45)] ${
            TOAST_STYLES[toast.type] || TOAST_STYLES.info
          }`}
        >
          <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">
            {TOAST_ICONS[toast.type] || 'info'}
          </span>
          <div className="flex-1 min-w-0">
            {toast.title && <p className="text-label-lg text-primary">{toast.title}</p>}
            {toast.message && <p className="text-body-sm text-on-surface-variant mt-0.5">{toast.message}</p>}
          </div>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-on-surface-variant hover:text-on-surface p-0.5"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      ))}
    </div>
  );
}
