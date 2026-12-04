import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services/userService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSummary = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await userService.getDashboardSummary();
      setSummary(data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard summary.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  if (loading) return <SkeletonLoader rows={5} />;
  if (error) return <ErrorState message={error} onRetry={loadSummary} />;

  const membership = summary?.activeMembership;
  const now = new Date();
  const start = membership ? new Date(membership.startAt) : null;
  const end = membership ? new Date(membership.expiresAt) : null;
  const totalDays = start && end ? Math.max(1, Math.round((end - start) / 86400000)) : 1;
  const remainingDays = end ? Math.max(0, Math.ceil((end - now) / 86400000)) : 0;
  const elapsedPct = membership
    ? Math.min(100, Math.max(5, Math.round(((totalDays - remainingDays) / totalDays) * 100)))
    : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MEMBER PORTAL"
        title={`HELLO, ${(user?.name || 'MEMBER').toUpperCase()}`}
        subtitle="Ready to get stronger today?"
      />

      {membership ? (
        <section className="bg-surface-container border border-outline-variant rounded-xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-outline-variant">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-label-md text-on-surface-variant uppercase tracking-wider">
                  Current Plan
                </span>
                <StatusBadge status={membership.status} />
              </div>
              <h2 className="font-display text-headline-lg text-primary">
                {membership.planSnapshot?.name || 'Membership'}
              </h2>
            </div>
            <div className="text-left lg:text-right">
              <p className="text-label-md text-on-surface-variant">Remaining Days</p>
              <p className="font-display text-headline-md text-primary-container tabular-nums">
                {remainingDays} Days Left
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6">
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4">
              <p className="text-label-md text-on-surface-variant mb-1">Start Date</p>
              <p className="text-title-md text-on-surface tabular-nums">
                {formatDate(membership.startAt)}
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4">
              <p className="text-label-md text-on-surface-variant mb-1">Expiry Date</p>
              <p className="text-title-md text-on-surface tabular-nums">
                {formatDate(membership.expiresAt)}
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-4">
              <p className="text-label-md text-on-surface-variant mb-1">Queued Renewals</p>
              <p className="text-title-md text-on-surface tabular-nums">
                {summary?.scheduledMemberships?.length || 0}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-label-md">
              <span className="text-on-surface-variant">Membership Cycle Progress</span>
              <span className="text-primary-container tabular-nums">
                {elapsedPct}% Elapsed · {remainingDays} Days Left
              </span>
            </div>
            <div className="w-full h-2.5 bg-surface-container-low rounded-full overflow-hidden border border-outline-variant">
              <div
                className="h-full bg-primary-container rounded-full transition-all duration-500"
                style={{ width: `${elapsedPct}%` }}
              />
            </div>
          </div>
        </section>
      ) : (
        <EmptyState
          icon="card_membership"
          title="No Active Membership"
          description="Select a membership pass to activate your training access."
          action={
            <Link
              to="/membership"
              className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg"
            >
              Explore Membership Plans
            </Link>
          }
        />
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Current Membership"
          value={
            membership ? `${membership.planSnapshot?.durationMonths || 0} Months` : 'None'
          }
          icon="verified"
          accent
        />
        <StatCard label="Days Remaining" value={remainingDays} icon="schedule" />
        <StatCard
          label="Memberships Purchased"
          value={summary?.totalMemberships ?? 0}
          icon="loyalty"
        />
        <StatCard
          label="Total Amount Spent"
          value={formatINR(summary?.totalSpentPaise ?? 0)}
          icon="payments"
          accent
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between">
            <div>
              <h3 className="font-display text-headline-sm text-primary">Recent Payment Activity</h3>
              <p className="text-body-sm text-on-surface-variant mt-0.5">
                Latest verified membership transactions
              </p>
            </div>
            <Link
              to="/dashboard/payments"
              className="text-label-md text-primary-container hover:underline"
            >
              View All
            </Link>
          </div>
          {summary?.recentPayments?.length ? (
            <div className="divide-y divide-outline-variant">
              {summary.recentPayments.map((tx) => (
                <div
                  key={tx.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-title-md text-primary">{tx.planName}</p>
                    <p className="text-body-sm text-on-surface-variant tabular-nums">
                      {tx.razorpayOrderId} · {formatDate(tx.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-title-md text-primary tabular-nums">
                      {formatINR(tx.amountPaise)}
                    </span>
                    <StatusBadge status={tx.status} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-body-md text-on-surface-variant">
              No payment activity recorded yet.
            </div>
          )}
        </div>

        <div className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-4 h-fit">
          <h3 className="font-display text-headline-sm text-primary">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/membership"
              className="flex items-center justify-between p-3.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
            >
              <span>Renew or Upgrade Plan</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link
              to="/dashboard/membership"
              className="flex items-center justify-between p-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface text-label-lg hover:bg-surface-container-high transition-colors"
            >
              <span>View Membership History</span>
              <span className="material-symbols-outlined text-[18px]">history</span>
            </Link>
            <Link
              to="/dashboard/profile"
              className="flex items-center justify-between p-3.5 rounded-lg bg-surface-container-low border border-outline-variant text-on-surface text-label-lg hover:bg-surface-container-high transition-colors"
            >
              <span>Update Profile Details</span>
              <span className="material-symbols-outlined text-[18px]">person</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
