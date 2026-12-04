import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PrimaryButton from '../../components/common/PrimaryButton';
import { paymentService } from '../../services/paymentService';

export default function PaymentPendingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');

  const [checking, setChecking] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const checkStatus = useCallback(async () => {
    if (!orderId) return;
    try {
      setChecking(true);
      const data = await paymentService.getOrderStatus(orderId);
      if (data.status === 'paid' && data.membership) {
        navigate(`/payment/success?orderId=${encodeURIComponent(orderId)}`, { replace: true });
      } else if (data.status === 'failed') {
        navigate(`/payment/failed?orderId=${encodeURIComponent(orderId)}`, { replace: true });
      }
    } finally {
      setChecking(false);
    }
  }, [orderId, navigate]);

  useEffect(() => {
    if (!orderId || attempts >= 5) return undefined;
    const timer = setTimeout(() => {
      setAttempts((n) => n + 1);
      checkStatus();
    }, 3000);
    return () => clearTimeout(timer);
  }, [orderId, attempts, checkStatus]);

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-surface-container border border-rf-warning/40 rounded-xl p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-rf-warning/15 border border-rf-warning/40 text-rf-warning flex items-center justify-center mx-auto">
          <LoadingSpinner size="md" className="border-rf-warning border-t-transparent" />
        </div>

        <div>
          <p className="text-label-sm text-rf-warning uppercase tracking-widest mb-1">
            VERIFICATION IN PROGRESS
          </p>
          <h1 className="font-display text-headline-lg text-primary">
            Confirming Your Payment
          </h1>
          <p className="text-body-md text-on-surface-variant mt-2">
            We are awaiting final server-side confirmation from Razorpay. Your membership will
            activate automatically once verified.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {orderId && (
            <PrimaryButton onClick={checkStatus} loading={checking} icon="refresh">
              Refresh Status
            </PrimaryButton>
          )}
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
