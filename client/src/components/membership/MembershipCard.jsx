import { formatINR } from '../../utils/formatters';
import PrimaryButton from '../common/PrimaryButton';
import SecondaryButton from '../common/SecondaryButton';

export default function MembershipCard({ plan, onSelect, ctaLabel = 'Select Plan' }) {
  const isHighlighted = plan.durationMonths === 6 || plan.highlightLabel === 'Most Popular';

  return (
    <article
      className={`relative flex flex-col justify-between rounded-xl p-6 lg:p-8 border transition-colors ${
        isHighlighted
          ? 'bg-surface-container border-primary-container'
          : 'bg-surface-container border-outline-variant hover:border-outline'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-label-md uppercase tracking-wider text-on-surface-variant">
            {plan.subtitle || `${plan.durationMonths} Month${plan.durationMonths > 1 ? 's' : ''}`}
          </span>
          {plan.highlightLabel && (
            <span
              className={`px-3 py-1 rounded-full text-label-sm uppercase tracking-wider ${
                isHighlighted
                  ? 'bg-primary-container text-on-primary-fixed'
                  : 'bg-surface-container-high border border-outline-variant text-on-surface'
              }`}
            >
              {plan.highlightLabel}
            </span>
          )}
        </div>

        <h3 className="font-display text-headline-md text-primary mb-2">{plan.name}</h3>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-primary tabular-nums">
            {formatINR(plan.pricePaise)}
          </span>
          <span className="text-body-md text-on-surface-variant">
            / {plan.durationMonths} {plan.durationMonths === 1 ? 'month' : 'months'}
          </span>
        </div>

        <p className="text-body-md text-on-surface-variant mb-6">{plan.description}</p>

        <ul className="space-y-3 mb-8 border-t border-outline-variant pt-6">
          {(plan.benefits || []).map((benefit, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-body-md text-on-surface">
              <span
                className="material-symbols-outlined text-primary-container text-[18px] shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        {isHighlighted ? (
          <PrimaryButton className="w-full" onClick={() => onSelect(plan)} icon="arrow_forward">
            {ctaLabel}
          </PrimaryButton>
        ) : (
          <SecondaryButton className="w-full" onClick={() => onSelect(plan)} icon="arrow_forward">
            {ctaLabel}
          </SecondaryButton>
        )}
        <p className="text-body-sm text-on-surface-variant text-center mt-3">
          One-time payment · No auto-renewal
        </p>
      </div>
    </article>
  );
}
