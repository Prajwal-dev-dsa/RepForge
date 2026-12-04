import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { paymentService } from '../../services/paymentService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderId));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderId) return undefined;
    let active = true;
    paymentService
      .getOrderStatus(orderId)
      .then((data) => {
        if (active) setStatusData(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to verify payment status.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderId]);

  if (loading) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <SkeletonLoader rows={4} />
      </div>
    );
  }

  if (error || !statusData || statusData.status !== 'paid' || !statusData.membership) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <ErrorState
          title="Payment Verification Required"
          message={
            error ||
            'We could not confirm a captured payment for this order yet. Check your payment history or refresh.'
          }
        />
      </div>
    );
  }

  const { plan, amountPaise, payment, membership } = statusData;

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-surface-container border border-secondary/40 rounded-xl p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-secondary-container/30 border border-secondary/50 text-secondary flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[32px]">check_circle</span>
        </div>

        <div>
          <p className="text-label-sm text-secondary uppercase tracking-widest mb-1">
            PAYMENT VERIFIED
          </p>
          <h1 className="font-display text-headline-lg text-primary">
            {membership.status === 'scheduled' ? 'Renewal Scheduled' : 'Membership Activated'}
          </h1>
          <p className="text-body-md text-on-surface-variant mt-2">
            Your payment has been captured and verified by RepForge.
          </p>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4 text-left space-y-2 text-body-md">
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Plan</span>
            <span className="text-on-surface">{plan?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Amount</span>
            <span className="text-on-surface tabular-nums">{formatINR(amountPaise)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Start Date</span>
            <span className="text-on-surface tabular-nums">{formatDate(membership.startAt)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Expiry Date</span>
            <span className="text-on-surface tabular-nums">{formatDate(membership.expiresAt)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-on-surface-variant">Payment ID</span>
            <span className="font-mono text-body-sm text-on-surface">
              {payment?.razorpayPaymentId || '—'}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
          >
            Go to Dashboard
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
