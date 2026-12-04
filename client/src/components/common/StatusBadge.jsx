const STATUS_STYLES = {
  active: {
    container: 'bg-secondary-container/30 border-secondary/50 text-secondary',
    dot: 'bg-secondary',
    label: 'Active',
  },
  captured: {
    container: 'bg-secondary-container/30 border-secondary/50 text-secondary',
    dot: 'bg-secondary',
    label: 'Captured',
  },
  scheduled: {
    container: 'bg-primary-container/15 border-primary-container/40 text-primary-container',
    dot: 'bg-primary-container',
    label: 'Scheduled',
  },
  pending: {
    container: 'bg-rf-warning/15 border-rf-warning/40 text-rf-warning',
    dot: 'bg-rf-warning',
    label: 'Pending',
  },
  expired: {
    container: 'bg-surface-container-high border-outline-variant text-on-surface-variant',
    dot: 'bg-on-surface-variant',
    label: 'Expired',
  },
  inactive: {
    container: 'bg-surface-container-high border-outline-variant text-on-surface-variant',
    dot: 'bg-on-surface-variant',
    label: 'Inactive',
  },
  failed: {
    container: 'bg-error-container/30 border-error/40 text-error',
    dot: 'bg-error',
    label: 'Failed',
  },
};

export default function StatusBadge({ status, label }) {
  const key = String(status || 'inactive').toLowerCase();
  const style = STATUS_STYLES[key] || STATUS_STYLES.inactive;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-label-sm uppercase tracking-wider ${style.container}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      <span>{label || style.label}</span>
    </span>
  );
}
