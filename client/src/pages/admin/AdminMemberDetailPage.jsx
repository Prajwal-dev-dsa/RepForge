import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatters';

export default function AdminMemberDetailPage() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMember = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getMemberById(id);
      setMember(data);
    } catch (err) {
      setError(err.message || 'Unable to load member details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadMember();
  }, [loadMember]);

  if (loading) return <SkeletonLoader rows={4} />;
  if (error) return <ErrorState message={error} onRetry={loadMember} />;

  return (
    <div className="space-y-6">
      <Link
        to="/admin/members"
        className="inline-flex items-center gap-1.5 text-label-lg text-on-surface-variant hover:text-primary-container"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Members
      </Link>

      <PageHeader
        eyebrow="MEMBER PROFILE"
        title={member.name}
        subtitle={member.email}
        actions={<StatusBadge status={member.isActive ? 'active' : 'inactive'} />}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface-container border border-outline-variant rounded-xl p-5">
          <p className="text-label-sm text-on-surface-variant uppercase mb-1">Phone</p>
          <p className="text-title-md text-primary">{member.phone || '—'}</p>
        </div>
        <div className="bg-surface-container border border-outline-variant rounded-xl p-5">
          <p className="text-label-sm text-on-surface-variant uppercase mb-1">Role</p>
          <p className="text-title-md text-primary capitalize">{member.role}</p>
        </div>
        <div className="bg-surface-container border border-outline-variant rounded-xl p-5">
          <p className="text-label-sm text-on-surface-variant uppercase mb-1">Joined On</p>
          <p className="text-title-md text-primary tabular-nums">{formatDate(member.createdAt)}</p>
        </div>
      </div>

      <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
        <h2 className="font-display text-headline-sm text-primary mb-2">
          Membership &amp; Payment History
        </h2>
        <p className="text-body-md text-on-surface-variant">
          Membership and Razorpay payment ledger records will be connected in Batch 4.
        </p>
      </div>
    </div>
  );
}
