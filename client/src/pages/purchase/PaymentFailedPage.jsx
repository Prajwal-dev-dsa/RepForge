import { Link, useSearchParams } from 'react-router-dom';

export default function PaymentFailedPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-surface-container border border-error/40 rounded-xl p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-error-container/30 border border-error/50 text-error flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[32px]">cancel</span>
        </div>

        <div>
          <p className="text-label-sm text-error uppercase tracking-widest mb-1">
            PAYMENT NOT COMPLETED
          </p>
          <h1 className="font-display text-headline-lg text-primary">
            Payment Could Not Be Completed
          </h1>
          <p className="text-body-md text-on-surface-variant mt-2">
            No membership was activated. If any amount was debited, it will be automatically
            reconciled or refunded by your bank.
          </p>
          {orderId && (
            <p className="text-body-sm text-on-surface-variant font-mono mt-2">
              Order Ref: {orderId}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/membership"
            className="px-6 py-3 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
          >
            Choose a Plan &amp; Retry
          </Link>
          <Link
            to="/dashboard/payments"
            className="px-6 py-3 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-label-lg hover:bg-surface-container-high transition-colors"
          >
            View Payment History
          </Link>
        </div>
      </div>
    </div>
  );
}
