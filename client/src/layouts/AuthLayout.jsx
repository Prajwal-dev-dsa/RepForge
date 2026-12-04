import { Link } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo';

export default function AuthLayout({
  children,
  heroImage,
  eyebrow = 'REPFORGE ACCESS',
  heroTitle = 'BUILD STRENGTH. BECOME UNSTOPPABLE.',
  heroSubtitle = 'Access your training membership, renewal timeline, and payment history from one disciplined workspace.',
}) {
  return (
    <div className="min-h-screen bg-surface text-on-surface grid grid-cols-1 lg:grid-cols-2">
      {/* Left Editorial Visual */}
      <div className="hidden lg:flex relative flex-col justify-between p-12 bg-surface-container-lowest border-r border-outline-variant overflow-hidden">
        {heroImage && (
          <img
            src={heroImage}
            alt="RepForge athletic training environment"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface/40" />
        <div className="relative z-10">
          <BrandLogo />
        </div>
        <div className="relative z-10 max-w-lg space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-label-sm text-primary-container tracking-wider">
            {eyebrow}
          </span>
          <h2 className="font-display text-display-lg text-primary tracking-tight">{heroTitle}</h2>
          <p className="text-body-lg text-on-surface-variant">{heroSubtitle}</p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <Link
            to="/"
            className="text-label-lg text-on-surface-variant hover:text-primary-container transition-colors inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            Back to Home
          </Link>
        </div>

        <main className="w-full max-w-md mx-auto my-auto py-8">{children}</main>

        <p className="text-body-sm text-on-surface-variant text-center">
          RepForge Member &amp; Admin Access · Secured with HttpOnly JWT Sessions
        </p>
      </div>
    </div>
  );
}
