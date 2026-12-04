import SecondaryButton from './SecondaryButton';

export default function ErrorState({
  title = 'Unable to load data',
  message = 'Something went wrong while fetching this section. Please try again.',
  onRetry = null,
}) {
  return (
    <div className="bg-surface-container border border-error/40 rounded-xl p-8 text-center flex flex-col items-center justify-center">
      <div className="w-12 h-12 rounded-xl bg-error-container/30 border border-error/40 flex items-center justify-center text-error mb-4">
        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
          error_outline
        </span>
      </div>
      <h3 className="font-display text-headline-sm text-primary mb-2">{title}</h3>
      <p className="text-body-md text-on-surface-variant max-w-md mb-5">{message}</p>
      {onRetry && (
        <SecondaryButton onClick={onRetry} icon="refresh">
          Retry
        </SecondaryButton>
      )}
    </div>
  );
}
