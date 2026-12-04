import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import ResponsiveTable from '../../components/common/ResponsiveTable';
import Pagination from '../../components/common/Pagination';
import Modal from '../../components/common/Modal';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { paymentService } from '../../services/paymentService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState(null);

  const loadPayments = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await paymentService.getMyPayments({
        page,
        limit: 10,
        status: statusFilter,
      });
      setPayments(data.items || []);
      setPagination(data.pagination || { page: 1, totalPages: 1 });
    } catch (err) {
      setError(err.message || 'Unable to load payment history.');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter]);

  useEffect(() => {
    loadPayments();
  }, [loadPayments]);

  const columns = [
    {
      key: 'id',
      header: 'Order ID',
      render: (row) => <span className="font-mono text-body-sm">{row.razorpayOrderId}</span>,
    },
    { key: 'planName', header: 'Membership Plan' },
    {
      key: 'amountPaise',
      header: 'Amount',
      render: (row) => <span className="tabular-nums">{formatINR(row.amountPaise)}</span>,
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (row) => <span className="tabular-nums">{formatDate(row.createdAt)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Details',
      align: 'right',
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedTx(row)}
          className="text-label-md text-primary-container hover:underline"
        >
          View
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="BILLING"
        title="Payment History"
        subtitle="Inspect your membership payment attempts and verified receipts."
      />

      <div className="flex justify-end">
        <select
          aria-label="Filter by payment status"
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
        <SkeletonLoader rows={4} />
      ) : error ? (
        <ErrorState message={error} onRetry={loadPayments} />
      ) : (
        <>
          <ResponsiveTable
            columns={columns}
            data={payments}
            keyExtractor={(row) => row.id}
            emptyTitle="No payments yet"
            emptyDescription="Your Razorpay payment attempts and receipts will appear here."
          />
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      <Modal
        isOpen={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        title="Transaction Details"
      >
        {selectedTx && (
          <div className="space-y-3 text-body-md">
            <div className="flex justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Order ID</span>
              <span className="font-mono text-on-surface">{selectedTx.razorpayOrderId}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Payment ID</span>
              <span className="font-mono text-on-surface">
                {selectedTx.razorpayPaymentId || '—'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Plan</span>
              <span className="text-on-surface">{selectedTx.planName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Amount</span>
              <span className="text-on-surface tabular-nums">
                {formatINR(selectedTx.amountPaise)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-outline-variant">
              <span className="text-on-surface-variant">Method</span>
              <span className="text-on-surface uppercase">{selectedTx.method || '—'}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-on-surface-variant">Status</span>
              <StatusBadge status={selectedTx.status} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
