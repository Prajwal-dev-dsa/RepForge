import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MembershipCard from '../../components/membership/MembershipCard';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { membershipService } from '../../services/membershipService';
import { useAuth } from '../../hooks/useAuth';

const FAQS = [
  {
    q: 'Are there any hidden fees or automatic recurring deductions?',
    a: 'No. RepForge memberships are one-time payments for 1, 6, or 12 months. You choose when to renew.',
  },
  {
    q: 'What happens if I renew before my current membership expires?',
    a: 'Under our proposed renewal policy, your new membership term starts automatically on the expiry date of your active plan—zero days lost.',
  },
  {
    q: 'Are the displayed prices final?',
    a: 'Current prices (₹499, ₹2,499, ₹4,499) are configurable placeholder values for development and will be loaded from MongoDB in Batch 3.',
  },
];

export default function MembershipPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, setSelectedPlanSlug } = useAuth();

  const loadPlans = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await membershipService.getPlans();
      setPlans(data);
    } catch (err) {
      setError(err.message || 'Could not load membership plans.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlanSlug(plan.slug);
    if (isAuthenticated) {
      navigate(`/checkout?plan=${plan.slug}`);
    } else {
      navigate(`/login?redirect=${encodeURIComponent(`/checkout?plan=${plan.slug}`)}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
          MEMBERSHIP PRICING
        </p>
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary mb-4">
          Invest in Your Strength
        </h1>
        <p className="text-body-lg text-on-surface-variant">
          Transparent, one-time membership passes with full access to all training zones.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SkeletonLoader rows={4} />
          <SkeletonLoader rows={4} />
          <SkeletonLoader rows={4} />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={loadPlans} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <MembershipCard
              key={plan.id}
              plan={plan}
              onSelect={handleSelectPlan}
              ctaLabel={isAuthenticated ? 'Proceed to Checkout' : 'Login to Purchase'}
            />
          ))}
        </div>
      )}

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto pt-6 border-t border-outline-variant">
        <h2 className="font-display text-headline-md text-primary text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div
              key={faq.q}
              className="bg-surface-container border border-outline-variant rounded-xl p-6"
            >
              <h3 className="font-display text-title-md text-primary mb-2">{faq.q}</h3>
              <p className="text-body-md text-on-surface-variant">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
