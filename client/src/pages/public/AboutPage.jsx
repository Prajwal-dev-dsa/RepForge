import { Link } from 'react-router-dom';
import { STITCH_ASSETS } from '../../constants/assets';

const FACILITIES = [
  {
    icon: 'fitness_center',
    title: 'Calibrated Strength Zone',
    description: 'Competition squat racks, Olympic lifting platforms, and dumbbells up to 60 kg.',
  },
  {
    icon: 'sprint',
    title: '30m Turf Conditioning Lane',
    description: 'Prowler sleds, battle ropes, plyo boxes, and kettlebells for athletic output.',
  },
  {
    icon: 'ecg_heart',
    title: 'Cardio & Engine Bay',
    description: 'Concept2 RowErgs, assault air bikes, and curved sprint treadmills.',
  },
  {
    icon: 'shower',
    title: 'Clean Locker & Recovery',
    description: 'Spacious changing rooms, showers, digital lockers, and hydration stations.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-surface-container-lowest border-b border-outline-variant overflow-hidden">
        <img
          src={STITCH_ASSETS.aboutHero}
          alt="RepForge gym interior"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 max-w-3xl">
          <p className="text-label-md text-primary-container uppercase tracking-widest mb-3">
            ABOUT REPFORGE
          </p>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary mb-5">
            Discipline, Consistency, Measurable Strength.
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            RepForge was built for people who take their training seriously—whether it is your first
            barbell session or your hundredth personal record.
          </p>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-label-md text-primary-container uppercase tracking-widest">
              OUR TRAINING PHILOSOPHY
            </p>
            <h2 className="font-display text-headline-lg text-primary">
              No Gimmicks. Just Progressive Overload &amp; Accountability.
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              We pair an uncluttered, dark-mode-inspired physical training floor with transparent
              digital membership management. No pushy sales tactics, no surprise auto-renewals—just
              world-class equipment and coaching support.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/membership"
                className="px-6 py-3 rounded-lg bg-primary-container text-on-primary-fixed text-label-lg hover:bg-primary-fixed-dim transition-colors"
              >
                View Membership Plans
              </Link>
              <Link
                to="/programs"
                className="px-6 py-3 rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-label-lg hover:bg-surface-container-high transition-colors"
              >
                Explore Programs
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[3/4]">
              <img
                src={STITCH_ASSETS.aboutChalk}
                alt="Chalked hands gripping barbell"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[3/4] mt-6">
              <img
                src={STITCH_ASSETS.aboutAthlete}
                alt="Strength athlete preparing for lift"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="bg-surface-container-low border-t border-outline-variant py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-label-md text-primary-container uppercase tracking-widest mb-2">
              FACILITIES
            </p>
            <h2 className="font-display text-headline-lg text-primary">
              Everything You Need Under One Roof
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITIES.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container border border-outline-variant rounded-xl p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-display text-headline-sm text-primary">{item.title}</h3>
                <p className="text-body-md text-on-surface-variant">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
