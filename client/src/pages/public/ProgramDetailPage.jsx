import { Link, useParams } from 'react-router-dom';
import { FITNESS_PROGRAMS } from '../../constants/programs';
import EmptyState from '../../components/common/EmptyState';

export default function ProgramDetailPage() {
  const { slug } = useParams();
  const program = FITNESS_PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <EmptyState
          icon="fitness_center"
          title="Program Not Found"
          description="The requested training program could not be found."
          action={
            <Link
              to="/programs"
              className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg"
            >
              Browse All Programs
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-14 space-y-12">
      <Link
        to="/programs"
        className="inline-flex items-center gap-1.5 text-label-lg text-on-surface-variant hover:text-primary-container transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Programs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container">
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-surface-container border border-outline-variant text-label-sm text-primary-container uppercase tracking-wider mb-3">
              {program.category}
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-primary mb-3">
              {program.title}
            </h1>
            <p className="text-body-lg text-on-surface-variant">{program.overview}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-surface-container border border-outline-variant">
              <p className="text-label-sm text-on-surface-variant uppercase mb-1">Session Length</p>
              <p className="font-display text-title-md text-primary">{program.duration}</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container border border-outline-variant">
              <p className="text-label-sm text-on-surface-variant uppercase mb-1">Experience Level</p>
              <p className="font-display text-title-md text-primary">{program.level}</p>
            </div>
            <div className="sm:col-span-2 p-4 rounded-xl bg-surface-container border border-outline-variant">
              <p className="text-label-sm text-on-surface-variant uppercase mb-1">
                Typical Schedule (Sample)
              </p>
              <p className="text-body-md text-on-surface">{program.schedule}</p>
            </div>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-xl p-6">
            <h2 className="font-display text-headline-sm text-primary mb-4">Program Highlights</h2>
            <ul className="space-y-3">
              {program.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-[18px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/membership"
              className="px-6 py-3 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
            >
              Choose a Membership Plan
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-label-lg hover:bg-surface-container-high transition-colors"
            >
              Ask a Coach
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
