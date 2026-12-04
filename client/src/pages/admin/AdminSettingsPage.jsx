import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import PrimaryButton from '../../components/common/PrimaryButton';
import FormInput from '../../components/forms/FormInput';
import { useToast } from '../../hooks/useToast';

export default function AdminSettingsPage() {
  const { addToast } = useToast();
  const [settings, setSettings] = useState({
    clubName: 'RepForge Fitness Club',
    businessTimezone: 'Asia/Kolkata',
    currency: 'INR',
    queueRenewals: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Admin Settings Updated (Demo UI)',
      message: 'Operational configuration persistence will be wired in Batch 3.',
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        eyebrow="OPERATIONS"
        title="Admin Settings"
        subtitle="Configure club operational defaults and renewal policy flags."
      />

      <form
        onSubmit={handleSave}
        className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-5"
      >
        <FormInput
          id="admin-club-name"
          label="Club Display Name"
          value={settings.clubName}
          onChange={(e) => setSettings({ ...settings, clubName: e.target.value })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            id="admin-tz"
            label="Business Timezone"
            value={settings.businessTimezone}
            disabled
          />
          <FormInput
            id="admin-currency"
            label="Default Currency"
            value={settings.currency}
            disabled
          />
        </div>

        <div className="flex items-center justify-between gap-4 pt-2 border-t border-outline-variant">
          <div>
            <p className="text-title-md text-primary">Queue Early Renewals</p>
            <p className="text-body-sm text-on-surface-variant">
              Schedule new verified purchases to start at the current active membership expiry.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Queue early renewals"
            checked={settings.queueRenewals}
            onChange={(e) => setSettings({ ...settings, queueRenewals: e.target.checked })}
            className="h-5 w-5 rounded border-outline-variant bg-surface-container-low text-primary-container focus:ring-primary-container"
          />
        </div>

        <PrimaryButton type="submit">Save Operational Settings</PrimaryButton>
      </form>
    </div>
  );
}
