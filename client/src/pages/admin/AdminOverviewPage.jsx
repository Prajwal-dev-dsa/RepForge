import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { adminService } from '../../services/adminService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function AdminOverviewPage() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOverview = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getOverview();
      setOverview(data);
    } catch (err) {
      setError(err.message || 'Unable to load admin overview metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  if (loading) return <SkeletonLoader rows={5} />;
  if (error) return <ErrorState message={error} onRetry={loadOverview} />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="ADMIN OPERATIONS"
        title="Admin Overview"
        subtitle="Real-time membership metrics and captured revenue from MongoDB Atlas."
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Members" value={overview.totalMembers} icon="group" accent />
        <StatCard
          label="Active Memberships"
          value={overview.activeMemberships}
          icon="verified"
          accent
        />
        <StatCard label="Expired Memberships" value={overview.expiredMemberships} icon="history" />
        <StatCard
          label="Captured Revenue"
          value={formatINR(overview.totalRevenuePaise)}
          icon="payments"
          subtext="Verified captured payments only"
          accent
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
            <h3 className="font-display text-headline-sm text-primary">Recent Registrations</h3>
            <Link to="/admin/members" className="text-label-md text-primary-container hover:underline">
              All Members
            </Link>
          </div>
          {overview.recentRegistrations?.length ? (
            <div className="divide-y divide-outline-variant">
              {overview.recentRegistrations.map((m) => (
                <div key={m.id} className="px-6 py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-title-md text-primary">{m.name}</p>
                    <p className="text-body-sm text-on-surface-variant">
                      {m.email} · {formatDate(m.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={m.isActive ? 'active' : 'inactive'} />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-body-md text-on-surface-variant">No members registered yet.</div>
          )}
        </div>

        <div className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
            <h3 className="font-display text-headline-sm text-primary">Recent Transactions</h3>
            <Link
              to="/admin/transactions"
              className="text-label-md text-primary-container hover:underline"
            >
              All Transactions
            </Link>
          </div>
          {overview.recentTransactions?.length ? (
            <div className="divide-y divide-outline-variant">
              {overview.recentTransactions.map((tx) => (
                <div key={tx.id} className="px-6 py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-title-md text-primary">{tx.memberName}</p>
                    <p className="text-body-sm text-on-surface-variant">
                      {tx.planName} · {formatDate(tx.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-title-md text-primary tabular-nums">
                      {formatINR(tx.amountPaise)}
                    </span>
                    <StatusBadge status={tx.status} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-body-md text-on-surface-variant">
              No transactions recorded yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
