import LoadingSpinner from './LoadingSpinner';

export default function PrimaryButton({
  children,
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  icon = null,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${className}`}
      {...props}
    >
      {loading ? (
        <LoadingSpinner size="sm" className="border-on-primary-fixed border-t-transparent" />
      ) : (
        icon && <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{icon}</span>
      )}
      <span>{children}</span>
    </button>
  );
}
