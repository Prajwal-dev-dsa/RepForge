import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-surface-container border border-outline-variant rounded-xl p-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-label-sm text-primary-container uppercase">
          404 · Not Found
        </span>
        <h1 className="font-display text-headline-lg text-primary">Page Not Found</h1>
        <p className="text-body-md text-on-surface-variant">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
