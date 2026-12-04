import LoadingSpinner from './LoadingSpinner';

export default function SecondaryButton({
  children,
  type = 'button',
  variant = 'default',
  loading = false,
  disabled = false,
  className = '',
  icon = null,
  ...props
}) {
  const variants = {
    default:
      'border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container-high hover:border-outline',
    destructive:
      'border border-rf-danger/60 bg-surface-container-low text-rf-danger hover:bg-rf-danger/10 hover:border-rf-danger',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-label-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${variants[variant] || variants.default} ${className}`}
      {...props}
    >
      {loading ? (
        <LoadingSpinner size="sm" />
      ) : (
        icon && <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{icon}</span>
      )}
      <span>{children}</span>
    </button>
  );
}
