import { Link } from 'react-router-dom';
import { LEGAL_POLICIES } from '../../constants/legal';

export default function LegalPolicyPage({ policyId }) {
  const policy = LEGAL_POLICIES.find((p) => p.id === policyId) || LEGAL_POLICIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-14">
      <div className="mb-10">
        <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
          LEGAL &amp; POLICIES
        </p>
        <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary mb-2">
          {policy.title}
        </h1>
        <p className="text-body-sm text-rf-warning">{policy.lastUpdated}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-1 space-y-1.5">
          {LEGAL_POLICIES.map((item) => {
            const active = item.id === policy.id;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`block px-4 py-2.5 rounded-lg text-label-lg border transition-colors ${
                  active
                    ? 'bg-primary-container text-on-primary-fixed border-primary-container'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </aside>

        {/* Policy Body */}
        <article className="lg:col-span-3 bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 space-y-6">
          {policy.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-display text-headline-sm text-primary">{sec.heading}</h2>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
