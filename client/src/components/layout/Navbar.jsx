import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import { useAuth } from '../../hooks/useAuth';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/membership', label: 'Membership' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-container-low/95 backdrop-blur border-b border-outline-variant">
      <nav
        aria-label="Primary Navigation"
        className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4"
      >
        <BrandLogo />

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-label-lg transition-colors duration-200 pb-1 ${
                  isActive
                    ? 'text-primary-container border-b-2 border-primary-container'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-label-lg hover:bg-surface-container-high hover:border-outline transition-all"
              >
                {isAdmin ? 'Admin Portal' : 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-surface-container-high text-on-surface-variant text-label-lg hover:text-error transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-label-lg hover:bg-surface-container-high hover:border-outline transition-all"
              >
                Login
              </Link>
              <Link
                to="/membership"
                className="px-5 py-2 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-all"
              >
                Join Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-lg bg-surface-container border border-outline-variant text-on-surface hover:border-outline"
        >
          <span className="material-symbols-outlined text-[22px]">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-outline-variant bg-surface-container-low px-4 py-5 space-y-4">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-lg text-label-lg ${
                    isActive
                      ? 'bg-primary-container text-on-primary-fixed'
                      : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="pt-3 border-t border-outline-variant flex flex-col gap-2.5">
            {isAuthenticated ? (
              <>
                <Link
                  to={isAdmin ? '/admin' : '/dashboard'}
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg"
                >
                  {isAdmin ? 'Admin Portal' : 'Member Dashboard'}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-center px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-label-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg border border-outline-variant text-on-surface text-label-lg"
                >
                  Login
                </Link>
                <Link
                  to="/membership"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg"
                >
                  Join Now
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
