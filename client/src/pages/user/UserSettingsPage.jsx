import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import PrimaryButton from '../../components/common/PrimaryButton';
import { useToast } from '../../hooks/useToast';

export default function UserSettingsPage() {
  const { addToast } = useToast();
  const [prefs, setPrefs] = useState({
    renewalReminders: true,
    receiptEmails: true,
    timezone: 'Asia/Kolkata',
  });

  const handleSave = (e) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Preferences Saved (Demo)',
      message: 'Notification settings will persist to MongoDB in Batch 3.',
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        eyebrow="PREFERENCES"
        title="Settings"
        subtitle="Configure member notifications and display preferences."
      />

      <form
        onSubmit={handleSave}
        className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-6"
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline-variant">
          <div>
            <p className="text-title-md text-primary">Membership Expiry Reminders</p>
            <p className="text-body-sm text-on-surface-variant">
              Receive reminders 7 days before your active pass expires.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Membership expiry reminders"
            checked={prefs.renewalReminders}
            onChange={(e) => setPrefs({ ...prefs, renewalReminders: e.target.checked })}
            className="h-5 w-5 rounded border-outline-variant bg-surface-container-low text-primary-container focus:ring-primary-container"
          />
        </div>

        <div className="flex items-center justify-between gap-4 pb-4 border-b border-outline-variant">
          <div>
            <p className="text-title-md text-primary">Payment Receipt Notifications</p>
            <p className="text-body-sm text-on-surface-variant">
              Receive email confirmation when a Razorpay transaction is verified.
            </p>
          </div>
          <input
            type="checkbox"
            aria-label="Payment receipt notifications"
            checked={prefs.receiptEmails}
            onChange={(e) => setPrefs({ ...prefs, receiptEmails: e.target.checked })}
            className="h-5 w-5 rounded border-outline-variant bg-surface-container-low text-primary-container focus:ring-primary-container"
          />
        </div>

        <div>
          <label htmlFor="tz-select" className="block text-label-md text-on-surface mb-1.5">
            Display Timezone
          </label>
          <select
            id="tz-select"
            value={prefs.timezone}
            onChange={(e) => setPrefs({ ...prefs, timezone: e.target.value })}
            className="w-full sm:w-72 rounded-lg bg-surface-container-low border border-outline-variant px-3.5 py-2.5 text-body-md text-on-surface"
          >
            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
          </select>
        </div>

        <PrimaryButton type="submit">Save Preferences</PrimaryButton>
      </form>
    </div>
  );
}
