import { Link } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-outline-variant">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-body-md text-on-surface-variant">
              Build Strength. Become Unstoppable. High-performance strength &amp; conditioning club.
            </p>
            <p className="text-body-sm text-on-surface-variant">
              Sample Address: 100 Feet Road, Indiranagar, Bengaluru 560038 (Placeholder)
            </p>
          </div>

          <div>
            <h3 className="font-display text-title-md text-primary mb-4">Explore</h3>
            <ul className="space-y-2.5 text-body-md text-on-surface-variant">
              <li>
                <Link to="/about" className="hover:text-primary-container transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-primary-container transition-colors">
                  Fitness Programs
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-primary-container transition-colors">
                  Membership Plans
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-container transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-title-md text-primary mb-4">Member Portal</h3>
            <ul className="space-y-2.5 text-body-md text-on-surface-variant">
              <li>
                <Link to="/login" className="hover:text-primary-container transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-primary-container transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-primary-container transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/dashboard/payments" className="hover:text-primary-container transition-colors">
                  Payment History
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-title-md text-primary mb-4">Policies</h3>
            <ul className="space-y-2.5 text-body-md text-on-surface-variant">
              <li>
                <Link to="/privacy-policy" className="hover:text-primary-container transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary-container transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/membership-policy" className="hover:text-primary-container transition-colors">
                  Membership Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="hover:text-primary-container transition-colors">
                  Refund &amp; Cancellation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-on-surface-variant">
          <p>© {new Date().getFullYear()} RepForge Fitness Club. All rights reserved.</p>
          <p>Hours: Mon–Sat 5:00 AM – 11:00 PM · Sun 7:00 AM – 8:00 PM (Sample)</p>
        </div>
      </div>
    </footer>
  );
}
