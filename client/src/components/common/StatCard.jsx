export default function StatCard({ label, value, icon, subtext = null, accent = false }) {
  return (
    <div className="bg-surface-container border border-outline-variant rounded-xl p-5 hover:border-outline transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-label-md text-on-surface-variant">{label}</span>
        {icon && (
          <span
            className={`material-symbols-outlined text-[20px] ${
              accent ? 'text-primary-container' : 'text-on-surface-variant'
            }`}
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
      </div>
      <p className="font-display text-headline-md text-primary tabular-nums">{value}</p>
      {subtext && <p className="text-body-sm text-on-surface-variant mt-1">{subtext}</p>}
    </div>
  );
}
