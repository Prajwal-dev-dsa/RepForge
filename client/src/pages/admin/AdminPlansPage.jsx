import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import PrimaryButton from '../../components/common/PrimaryButton';
import SecondaryButton from '../../components/common/SecondaryButton';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/forms/FormInput';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import ErrorState from '../../components/common/ErrorState';
import { adminService } from '../../services/adminService';
import { formatINR } from '../../utils/formatters';
import { useToast } from '../../hooks/useToast';

export default function AdminPlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingPlan, setEditingPlan] = useState(null);
  const [priceRupees, setPriceRupees] = useState('');
  const [planName, setPlanName] = useState('');
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const loadPlans = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getPlans();
      setPlans(data);
    } catch (err) {
      setError(err.message || 'Unable to load membership plans.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlans();
  }, [loadPlans]);

  const openEditModal = (plan) => {
    setEditingPlan(plan);
    setPlanName(plan.name);
    setPriceRupees(String(Math.round(plan.pricePaise / 100)));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    const numeric = Number(priceRupees);
    if (!planName.trim() || Number.isNaN(numeric) || numeric <= 0) {
      addToast({ type: 'error', title: 'Invalid Input', message: 'Enter a valid name and price.' });
      return;
    }
    try {
      setSaving(true);
      const updated = await adminService.updatePlan(editingPlan.id, {
        name: planName.trim(),
        pricePaise: Math.round(numeric * 100),
      });
      setPlans((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setEditingPlan(null);
      addToast({
        type: 'success',
        title: 'Plan Updated',
        message: 'Changes persisted to MongoDB Atlas.',
      });
    } catch (err) {
      addToast({ type: 'error', title: 'Update Failed', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (plan) => {
    try {
      const updated = await adminService.setPlanStatus(plan.id, !plan.isActive);
      setPlans((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      addToast({
        type: 'success',
        title: 'Plan Status Updated',
        message: `${updated.name} is now ${updated.isActive ? 'active' : 'inactive'}.`,
      });
    } catch (err) {
      addToast({ type: 'error', title: 'Action Failed', message: err.message });
    }
  };

  if (loading) return <SkeletonLoader rows={4} />;
  if (error) return <ErrorState message={error} onRetry={loadPlans} />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="PLAN CATALOG"
        title="Membership Plan Management"
        subtitle="Manage MongoDB-backed membership plans, pricing, and availability."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-surface-container border border-outline-variant rounded-xl p-6 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-label-sm text-on-surface-variant uppercase">
                  {plan.durationMonths} Month{plan.durationMonths > 1 ? 's' : ''}
                </span>
                <StatusBadge status={plan.isActive ? 'active' : 'inactive'} />
              </div>
              <h2 className="font-display text-headline-md text-primary">{plan.name}</h2>
              <p className="font-display text-headline-lg text-primary-container tabular-nums">
                {formatINR(plan.pricePaise)}
              </p>
              <p className="text-body-sm text-on-surface-variant">{plan.description}</p>
            </div>

            <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
              <PrimaryButton onClick={() => openEditModal(plan)} icon="edit">
                Edit Plan &amp; Price
              </PrimaryButton>
              <SecondaryButton onClick={() => handleToggleStatus(plan)}>
                {plan.isActive ? 'Deactivate Plan' : 'Activate Plan'}
              </SecondaryButton>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={Boolean(editingPlan)}
        onClose={() => setEditingPlan(null)}
        title={`Edit ${editingPlan?.name || 'Plan'}`}
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <FormInput
            id="edit-plan-name"
            label="Plan Name"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            required
          />
          <FormInput
            id="edit-plan-price"
            type="number"
            label="Price (INR ₹)"
            value={priceRupees}
            onChange={(e) => setPriceRupees(e.target.value)}
            helperText="Stored in paise on the server. Applies to future purchases only."
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <SecondaryButton onClick={() => setEditingPlan(null)} disabled={saving}>
              Cancel
            </SecondaryButton>
            <PrimaryButton type="submit" loading={saving}>
              Save Changes
            </PrimaryButton>
          </div>
        </form>
      </Modal>
    </div>
  );
}
