import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import ResponsiveTable from '../../components/common/ResponsiveTable';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import { membershipService } from '../../services/membershipService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function MyMembershipPage() {
  const [data, setData] = useState({
    currentMembership: null,
    scheduledMemberships: [],
    history: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMemberships = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await membershipService.getMyMembershipSummary();
      setData(res);
    } catch (err) {
      setError(err.message || 'Unable to load membership details.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMemberships();
  }, [loadMemberships]);

  const columns = [
    {
      key: 'planName',
      header: 'Plan',
      render: (row) => row.planSnapshot?.name || 'Membership',
    },
    {
      key: 'durationMonths',
      header: 'Duration',
      render: (row) => {
        const months = row.planSnapshot?.durationMonths || 1;
        return `${months} Month${months > 1 ? 's' : ''}`;
      },
    },
    {
      key: 'startAt',
      header: 'Start Date',
      render: (row) => <span className="tabular-nums">{formatDate(row.startAt)}</span>,
    },
    {
      key: 'expiresAt',
      header: 'Expiry Date',
      render: (row) => <span className="tabular-nums">{formatDate(row.expiresAt)}</span>,
    },
    {
      key: 'pricePaise',
      header: 'Amount',
      render: (row) => (
        <span className="tabular-nums">{formatINR(row.planSnapshot?.pricePaise || 0)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  if (loading) return <SkeletonLoader rows={4} />;
  if (error) return <ErrorState message={error} onRetry={loadMemberships} />;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="MEMBERSHIP"
        title="My Membership"
        subtitle="Manage your active pass, scheduled renewals, and historical terms."
        actions={
          <Link
            to="/membership"
            className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
          >
            Renew / Explore Plans
          </Link>
        }
      />

      {data.currentMembership ? (
        <section className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-label-sm text-on-surface-variant uppercase">Active Term</p>
              <h2 className="font-display text-headline-md text-primary mt-1">
                {data.currentMembership.planSnapshot?.name}
              </h2>
            </div>
            <StatusBadge status={data.currentMembership.status} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
              <p className="text-label-sm text-on-surface-variant uppercase">Valid From</p>
              <p className="text-title-md text-on-surface tabular-nums mt-1">
                {formatDate(data.currentMembership.startAt)}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
              <p className="text-label-sm text-on-surface-variant uppercase">Valid Until</p>
              <p className="text-title-md text-on-surface tabular-nums mt-1">
                {formatDate(data.currentMembership.expiresAt)}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant">
              <p className="text-label-sm text-on-surface-variant uppercase">Renewal Policy</p>
              <p className="text-body-md text-on-surface mt-1">
                Early renewals queue after expiry
              </p>
            </div>
          </div>
        </section>
      ) : (
        <EmptyState
          icon="card_membership"
          title="No Active Membership"
          description="You do not have an active membership pass right now."
          action={
            <Link
              to="/membership"
              className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg"
            >
              Purchase a Plan
            </Link>
          }
        />
      )}

      {data.scheduledMemberships?.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-headline-sm text-primary">Scheduled Renewals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.scheduledMemberships.map((item) => (
              <div
                key={item._id || item.id}
                className="bg-surface-container border border-primary-container/40 rounded-xl p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-title-md text-primary">{item.planSnapshot?.name}</p>
                  <p className="text-body-sm text-on-surface-variant tabular-nums mt-1">
                    {formatDate(item.startAt)} → {formatDate(item.expiresAt)}
                  </p>
                </div>
                <StatusBadge status="scheduled" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-headline-sm text-primary">Membership History</h2>
        <ResponsiveTable
          columns={columns}
          data={data.history}
          keyExtractor={(row) => row._id || row.id}
          emptyTitle="No membership history"
          emptyDescription="Your purchased memberships will appear here once verified."
        />
      </section>
    </div>
  );
}
