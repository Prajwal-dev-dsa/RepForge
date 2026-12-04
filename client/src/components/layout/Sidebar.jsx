import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../hooks/useAuth';

export default function Sidebar({ items, badge = null, homeTo = '/', headerRight = null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-surface-container-low border-b border-outline-variant sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            className="p-2 rounded-lg bg-surface-container border border-outline-variant text-on-surface hover:border-outline transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">menu</span>
          </button>
          <BrandLogo to={homeTo} badge={badge} />
        </div>
        {headerRight}
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-surface-container-lowest/80 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-surface-container-low border-r border-outline-variant flex flex-col justify-between transition-all duration-200 shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div>
          <div className="flex items-center justify-between px-5 py-5 border-b border-outline-variant">
            {!collapsed && <BrandLogo to={homeTo} badge={badge} />}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">
                {collapsed ? 'chevron_right' : 'chevron_left'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="lg:hidden p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <nav aria-label="Portal Navigation" className="p-3 space-y-1.5">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-label-lg transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary-fixed'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-3 border-t border-outline-variant space-y-1.5">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
              public
            </span>
            {!collapsed && <span className="whitespace-nowrap">Public Site</span>}
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-on-surface-variant hover:text-rf-danger hover:bg-surface-container text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
              logout
            </span>
            {!collapsed && <span className="whitespace-nowrap">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
