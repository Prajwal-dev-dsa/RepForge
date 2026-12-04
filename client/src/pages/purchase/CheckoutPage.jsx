import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import PrimaryButton from '../../components/common/PrimaryButton';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { membershipService } from '../../services/membershipService';
import { paymentService } from '../../services/paymentService';
import { loadRazorpayCheckoutScript } from '../../utils/razorpayCheckout';
import { formatINR } from '../../utils/formatters';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

function createIdempotencyKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `rf_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, selectedPlanSlug } = useAuth();
  const { addToast } = useToast();
  const planIdentifier = searchParams.get('plan') || selectedPlanSlug || '6-months-half-yearly';

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stage, setStage] = useState('idle'); // idle | creating | verifying
  const idempotencyKeyRef = useRef(createIdempotencyKey());

  const loadPlan = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await membershipService.getPlanByIdOrSlug(planIdentifier);
      setPlan(data);
    } catch (err) {
      setError(err.message || 'Could not load selected membership plan.');
    } finally {
      setLoading(false);
    }
  }, [planIdentifier]);

  useEffect(() => {
    loadPlan();
    idempotencyKeyRef.current = createIdempotencyKey();
  }, [loadPlan]);

  const handleContinueToPayment = async () => {
    if (!plan || stage !== 'idle') return;

    try {
      setStage('creating');
      const [RazorpayConstructor, orderData] = await Promise.all([
        loadRazorpayCheckoutScript(),
        paymentService.createOrder({
          planId: plan.id,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      ]);

      const options = {
        key: orderData.razorpayKeyId,
        amount: orderData.amountPaise,
        currency: orderData.currency,
        name: 'RepForge',
        description: `${orderData.plan.name} Membership Pass`,
        order_id: orderData.razorpayOrderId,
        prefill: orderData.prefill,
        theme: {
          color: '#C7F36B',
        },
        modal: {
          ondismiss: () => {
            setStage('idle');
            addToast({
              type: 'info',
              title: 'Checkout Closed',
              message: 'Payment was not completed. You can retry whenever ready.',
            });
          },
        },
        handler: async (response) => {
          try {
            setStage('verifying');
            const verified = await paymentService.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verified.status === 'captured' && verified.membership) {
              navigate(`/payment/success?orderId=${encodeURIComponent(verified.orderId)}`, {
                replace: true,
              });
            } else if (verified.status === 'failed') {
              navigate(`/payment/failed?orderId=${encodeURIComponent(verified.orderId)}`, {
                replace: true,
              });
            } else {
              navigate(`/payment/pending?orderId=${encodeURIComponent(verified.orderId)}`, {
                replace: true,
              });
            }
          } catch (verifyErr) {
            addToast({
              type: 'warning',
              title: 'Verification Pending',
              message: verifyErr.message || 'Checking payment status with server...',
            });
            navigate(`/payment/pending?orderId=${encodeURIComponent(orderData.internalOrderId)}`, {
              replace: true,
            });
          } finally {
            setStage('idle');
          }
        },
      };

      const rzp = new RazorpayConstructor(options);
      rzp.on('payment.failed', () => {
        setStage('idle');
        navigate(`/payment/failed?orderId=${encodeURIComponent(orderData.internalOrderId)}`, {
          replace: true,
        });
      });
      rzp.open();
      setStage('idle');
    } catch (err) {
      setStage('idle');
      if (err.status === 401) {
        addToast({
          type: 'warning',
          title: 'Session Expired',
          message: 'Please sign in again to continue to payment.',
        });
        navigate(
          `/login?redirect=${encodeURIComponent(`/checkout?plan=${plan.slug}`)}`,
          { replace: true }
        );
        return;
      }
      addToast({
        type: 'error',
        title: 'Checkout Error',
        message: err.message || 'Unable to start Razorpay checkout.',
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <SkeletonLoader rows={5} />
      </div>
    );
  }

  if (error || !plan) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <ErrorState message={error} onRetry={loadPlan} />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-14 space-y-8">
      <div>
        <Link
          to="/membership"
          className="inline-flex items-center gap-1.5 text-label-lg text-on-surface-variant hover:text-primary-container mb-4"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Change Plan
        </Link>
        <p className="text-label-md text-primary-container uppercase tracking-widest mb-1">
          ORDER SUMMARY
        </p>
        <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary">
          Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline-variant">
              <div>
                <p className="text-label-sm text-on-surface-variant uppercase">Selected Plan</p>
                <h2 className="font-display text-headline-md text-primary mt-1">
                  {plan.name} {plan.subtitle ? `— ${plan.subtitle}` : ''}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-label-sm text-primary-container uppercase">
                One-Time Payment
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-md">
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
                <p className="text-label-sm text-on-surface-variant uppercase mb-1">Duration</p>
                <p className="text-title-md text-on-surface">
                  {plan.durationMonths} {plan.durationMonths === 1 ? 'Month' : 'Months'}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
                <p className="text-label-sm text-on-surface-variant uppercase mb-1">Billing Type</p>
                <p className="text-title-md text-on-surface">Single Charge (No Autopay)</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-2">
            <p className="text-label-sm text-on-surface-variant uppercase">Member Account</p>
            <p className="text-title-md text-primary">{user?.name || 'Member'}</p>
            <p className="text-body-md text-on-surface-variant">{user?.email || '—'}</p>
          </div>
        </div>

        <aside className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-6 h-fit">
          <h2 className="font-display text-headline-sm text-primary pb-4 border-b border-outline-variant">
            Payment Summary
          </h2>

          <div className="space-y-3 text-body-md">
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">{plan.name} Pass</span>
              <span className="text-on-surface tabular-nums">{formatINR(plan.pricePaise)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-on-surface-variant">Billing Mode</span>
              <span className="text-on-surface">One-time</span>
            </div>
            <div className="pt-3 border-t border-outline-variant flex items-center justify-between">
              <span className="text-title-md text-primary">Total Payable</span>
              <span className="font-display text-headline-md text-primary-container tabular-nums">
                {formatINR(plan.pricePaise)}
              </span>
            </div>
          </div>

          <PrimaryButton
            onClick={handleContinueToPayment}
            loading={stage !== 'idle'}
            icon="lock"
            className="w-full"
          >
            {stage === 'verifying'
              ? 'Verifying Payment...'
              : stage === 'creating'
                ? 'Initializing Checkout...'
                : 'Continue to Payment'}
          </PrimaryButton>

          <p className="text-body-sm text-on-surface-variant text-center">
            Secured by Razorpay Standard Checkout · Server-verified before activation
          </p>
        </aside>
      </div>
    </div>
  );
}
