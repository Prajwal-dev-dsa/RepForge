import { Link } from 'react-router-dom';

export default function BrandLogo({ to = '/', badge = null }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 font-display text-headline-sm text-primary tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded-lg"
    >
      <span className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-fixed shrink-0">
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden="true"
        >
          fitness_center
        </span>
      </span>
      <span>RepForge</span>
      {badge && (
        <span className="px-2 py-0.5 rounded bg-surface-container-high border border-outline-variant text-label-sm text-primary-container uppercase">
          {badge}
        </span>
      )}
    </Link>
  );
}
