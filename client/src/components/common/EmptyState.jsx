export default function EmptyState({
  icon = 'inbox',
  title = 'Nothing here yet',
  description = 'No records match your current view.',
  action = null,
}) {
  return (
    <div className="bg-surface-container border border-outline-variant rounded-xl p-10 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-xl bg-surface-container-high border border-outline-variant flex items-center justify-center text-on-surface-variant mb-4">
        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
          {icon}
        </span>
      </div>
      <h3 className="font-display text-headline-sm text-primary mb-2">{title}</h3>
      <p className="text-body-md text-on-surface-variant max-w-md mb-6">{description}</p>
      {action}
    </div>
  );
}
