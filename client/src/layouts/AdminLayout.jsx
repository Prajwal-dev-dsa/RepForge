import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: 'dashboard', end: true },
  { to: '/admin/members', label: 'Members', icon: 'group', end: false },
  { to: '/admin/plans', label: 'Membership Plans', icon: 'card_membership', end: false },
  { to: '/admin/transactions', label: 'Transactions', icon: 'receipt_long', end: false },
  { to: '/admin/settings', label: 'Settings', icon: 'settings', end: false },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-on-surface">
      <Sidebar items={ADMIN_NAV_ITEMS} badge="ADMIN PORTAL" homeTo="/admin" />
      <main className="flex-1 min-w-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
