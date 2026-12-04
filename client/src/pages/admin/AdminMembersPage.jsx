import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import ResponsiveTable from '../../components/common/ResponsiveTable';
import Pagination from '../../components/common/Pagination';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { adminService } from '../../services/adminService';
import { formatDate } from '../../utils/formatters';

export default function AdminMembersPage() {
  const [members, setMembers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const loadMembers = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getMembers({
        page,
        limit: 10,
        search,
        status: statusFilter,
      });
      setMembers(data.items || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message || 'Unable to load members.');
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const columns = [
    {
      key: 'name',
      header: 'Member',
      render: (row) => (
        <div>
          <p className="text-title-md text-primary">{row.name}</p>
          <p className="text-body-sm text-on-surface-variant">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (row) => <span className="text-body-md text-on-surface">{row.phone || '—'}</span>,
    },
    {
      key: 'isActive',
      header: 'Account Status',
      render: (row) => <StatusBadge status={row.isActive ? 'active' : 'inactive'} />,
    },
    {
      key: 'createdAt',
      header: 'Joined',
      render: (row) => <span className="tabular-nums">{formatDate(row.createdAt)}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <Link
          to={`/admin/members/${row.id}`}
          className="text-label-md text-primary-container hover:underline"
        >
          View Details
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="MEMBER DIRECTORY"
        title="Members Management"
        subtitle="Search, filter, and inspect registered RepForge member accounts."
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="search"
          aria-label="Search members"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1 rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-container"
        />
        <select
          aria-label="Filter by account status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:border-primary-container"
        >
          <option value="all">All Accounts</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader rows={5} />
      ) : error ? (
        <ErrorState message={error} onRetry={loadMembers} />
      ) : (
        <>
          <ResponsiveTable
            columns={columns}
            data={members}
            keyExtractor={(row) => row.id}
            emptyTitle="No members found"
            emptyDescription="No registered members match your current search or filter."
          />
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
