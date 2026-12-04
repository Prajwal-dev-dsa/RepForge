export default function PageHeader({ eyebrow, title, subtitle, actions = null }) {
  return (
    <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="text-label-md text-primary-container uppercase tracking-widest mb-1">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="text-body-lg text-on-surface-variant mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </section>
  );
}
