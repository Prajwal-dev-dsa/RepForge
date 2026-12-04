import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import ResponsiveTable from '../../components/common/ResponsiveTable';
import Pagination from '../../components/common/Pagination';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { adminService } from '../../services/adminService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const loadTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getTransactions({
        page,
        limit: 10,
        status: statusFilter,
        search,
      });
      setTransactions(data.items || []);
      setPagination(data.pagination || { page: 1, totalPages: 1 });
    } catch (err) {
      setError(err.message || 'Unable to load transactions.');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const columns = [
    {
      key: 'id',
      header: 'Order / Payment ID',
      render: (row) => (
        <div>
          <p className="font-mono text-body-sm text-primary">{row.razorpayOrderId}</p>
          <p className="font-mono text-body-sm text-on-surface-variant">
            {row.razorpayPaymentId || '—'}
          </p>
        </div>
      ),
    },
    {
      key: 'memberName',
      header: 'Member',
      render: (row) => (
        <div>
          <p className="text-on-surface">{row.memberName}</p>
          <p className="text-body-sm text-on-surface-variant">{row.memberEmail}</p>
        </div>
      ),
    },
    { key: 'planName', header: 'Plan' },
    {
      key: 'amountPaise',
      header: 'Amount',
      render: (row) => <span className="tabular-nums">{formatINR(row.amountPaise)}</span>,
    },
    {
      key: 'createdAt',
      header: 'Payment Date',
      render: (row) => <span className="tabular-nums">{formatDate(row.createdAt)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="RECONCILIATION"
        title="Transactions Management"
        subtitle="Inspect member payment attempts and verified Razorpay statuses."
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="search"
          aria-label="Search transactions"
          placeholder="Search by Razorpay order or payment ID..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1 rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary-container"
        />
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface focus:outline-none focus:border-primary-container"
        >
          <option value="all">All Statuses</option>
          <option value="captured">Captured</option>
          <option value="authorized">Authorized</option>
          <option value="failed">Failed</option>
          <option value="verification_pending">Verification Pending</option>
        </select>
      </div>

      {loading ? (
        <SkeletonLoader rows={5} />
      ) : error ? (
        <ErrorState message={error} onRetry={loadTransactions} />
      ) : (
        <>
          <ResponsiveTable
            columns={columns}
            data={transactions}
            keyExtractor={(row) => row.id}
            emptyTitle="No transactions found"
            emptyDescription="No Razorpay payment records match your search or filter."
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
