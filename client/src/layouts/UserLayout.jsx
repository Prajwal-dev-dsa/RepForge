import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import StatusBadge from '../components/common/StatusBadge';

const MEMBER_NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: 'dashboard', end: true },
  { to: '/dashboard/membership', label: 'My Membership', icon: 'card_membership', end: false },
  { to: '/dashboard/payments', label: 'Payment History', icon: 'receipt_long', end: false },
  { to: '/dashboard/profile', label: 'My Profile', icon: 'person', end: false },
  { to: '/dashboard/settings', label: 'Settings', icon: 'settings', end: false },
];

export default function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-on-surface">
      <Sidebar
        items={MEMBER_NAV_ITEMS}
        homeTo="/dashboard"
        headerRight={<StatusBadge status="active" />}
      />
      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
