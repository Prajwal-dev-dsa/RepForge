import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { STITCH_ASSETS } from '../../constants/assets';
import { FITNESS_PROGRAMS } from '../../constants/programs';
import MembershipCard from '../../components/membership/MembershipCard';
import SkeletonLoader from '../../components/common/SkeletonLoader';
import { membershipService } from '../../services/membershipService';
import { useAuth } from '../../hooks/useAuth';

const STATS = [
  { icon: 'groups', value: '500+', label: 'Active Members (Sample)' },
  { icon: 'sports_gymnastics', value: '20+', label: 'Expert Trainers (Sample)' },
  { icon: 'fitness_center', value: '15,000 sq ft', label: 'Training Floor' },
  { icon: 'schedule', value: '5 AM – 11 PM', label: 'Daily Access' },
];

const COACHES = [
  {
    name: 'Arjun Nair',
    role: 'Head Strength Coach (Sample)',
    image: STITCH_ASSETS.homeTrainer1,
    bio: 'Barbell biomechanics & powerlifting progression specialist.',
  },
  {
    name: 'Meera Menon',
    role: 'Conditioning Lead (Sample)',
    image: STITCH_ASSETS.homeTrainer2,
    bio: 'Metabolic conditioning, sled work, and athletic engine building.',
  },
  {
    name: 'Rohan Deshmukh',
    role: 'Hypertrophy Specialist (Sample)',
    image: STITCH_ASSETS.homeTrainer3,
    bio: 'Structured muscle-building splits and movement quality.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated, setSelectedPlanSlug } = useAuth();
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);

  useEffect(() => {
    let active = true;
    membershipService
      .getPlans()
      .then((data) => {
        if (active) setPlans(data);
      })
      .catch(() => {
        if (active) setPlans([]);
      })
      .finally(() => {
        if (active) setPlansLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectPlan = (plan) => {
    setSelectedPlanSlug(plan.slug);
    if (isAuthenticated) {
      navigate(`/checkout?plan=${plan.slug}`);
    } else {
      navigate(`/login?redirect=${encodeURIComponent(`/checkout?plan=${plan.slug}`)}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full min-h-[640px] lg:min-h-[760px] flex items-center overflow-hidden bg-surface-container-lowest">
        <img
          src={STITCH_ASSETS.heroMain}
          alt="RepForge athlete training in dark industrial strength gym"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface/85 to-surface/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/30" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low/90 border border-outline-variant mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              <span className="text-label-sm text-primary-container tracking-wider uppercase">
                BUILD STRENGTH. BECOME UNSTOPPABLE.
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary tracking-tight mb-6">
              FORGE YOUR STRONGER SELF.
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xl mb-10">
              More than a workout. A disciplined training environment with competition-grade
              equipment, transparent memberships, and zero hidden contracts.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/membership"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-all"
              >
                <span>Explore Memberships</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-surface-container-low/90 border border-outline-variant text-on-surface text-label-lg hover:bg-surface-container-high hover:border-outline transition-all"
              >
                <span>Discover RepForge</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gym Statistics Bar */}
      <section className="w-full bg-surface-container-low border-y border-outline-variant">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex items-center gap-4 ${
                  idx < STATS.length - 1 ? 'lg:border-r lg:border-outline-variant lg:pr-6' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary-container shrink-0">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    {stat.icon}
                  </span>
                </div>
                <div>
                  <div className="font-display text-headline-sm sm:text-headline-md text-primary tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-body-sm sm:text-body-md text-on-surface-variant">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / Facility Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container aspect-[4/3]">
            <img
              src={STITCH_ASSETS.homeAboutGym}
              alt="RepForge training floor with squat racks and dumbbells"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <p className="text-label-md text-primary-container uppercase tracking-widest">
              THE REPFORGE STANDARD
            </p>
            <h2 className="font-display text-headline-lg text-primary">
              Built for Focused Training Without Distractions
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              Every square foot of RepForge is engineered for measurable progress—calibrated plates,
              dedicated turf conditioning lanes, and structured programming for every experience
              level.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-surface-container border border-outline-variant">
                <span className="material-symbols-outlined text-primary-container mb-2">
                  verified
                </span>
                <h3 className="font-display text-title-md text-primary mb-1">
                  Transparent Pricing
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  One-time membership passes with zero recurring auto-debit surprises.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container border border-outline-variant">
                <span className="material-symbols-outlined text-primary-container mb-2">
                  monitoring
                </span>
                <h3 className="font-display text-title-md text-primary mb-1">
                  Self-Service Portal
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  Track validity, early renewals, and verified payment receipts anytime.
                </p>
              </div>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-label-lg text-primary-container hover:underline"
            >
              <span>Read our story</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="bg-surface-container-low border-y border-outline-variant py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
                TRAINING TRACKS
              </p>
              <h2 className="font-display text-headline-lg text-primary">
                Programs Engineered for Results
              </h2>
            </div>
            <Link
              to="/programs"
              className="inline-flex items-center gap-1.5 text-label-lg text-primary-container hover:underline"
            >
              <span>View all 6 programs</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FITNESS_PROGRAMS.slice(0, 3).map((program) => (
              <Link
                key={program.slug}
                to={`/programs/${program.slug}`}
                className="group bg-surface-container border border-outline-variant rounded-xl overflow-hidden hover:border-primary-container transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface-container-high">
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-label-sm text-primary-container uppercase tracking-wider">
                      {program.category}
                    </span>
                    <h3 className="font-display text-headline-sm text-primary mt-1 mb-2">
                      {program.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant">
                      {program.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-outline-variant flex items-center justify-between text-label-md text-on-surface">
                    <span>{program.duration}</span>
                    <span className="text-primary-container inline-flex items-center gap-1">
                      Details
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
            MEMBERSHIP PLANS
          </p>
          <h2 className="font-display text-headline-lg text-primary mb-3">
            Simple, One-Time Passes
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            Choose the commitment that fits your training cycle.
          </p>
        </div>
        {plansLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SkeletonLoader rows={4} />
            <SkeletonLoader rows={4} />
            <SkeletonLoader rows={4} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <MembershipCard key={plan.id} plan={plan} onSelect={handleSelectPlan} />
            ))}
          </div>
        )}
      </section>

      {/* Coaches Preview */}
      <section className="bg-surface-container-low border-t border-outline-variant py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
              COACHING TEAM (SAMPLE)
            </p>
            <h2 className="font-display text-headline-lg text-primary">
              Guided by Experienced Strength Coaches
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COACHES.map((coach) => (
              <div
                key={coach.name}
                className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface-container-high">
                  <img
                    src={coach.image}
                    alt={coach.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-headline-sm text-primary">{coach.name}</h3>
                  <p className="text-label-md text-primary-container mt-0.5 mb-3">{coach.role}</p>
                  <p className="text-body-md text-on-surface-variant">{coach.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
