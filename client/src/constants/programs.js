import { STITCH_ASSETS } from './assets';

export const FITNESS_PROGRAMS = [
  {
    slug: 'strength-training',
    title: 'Strength Training',
    category: 'Barbell & Power',
    level: 'All Levels',
    duration: '60 Mins / Session',
    schedule: 'Mon – Sat · 6:00 AM, 5:30 PM, 7:30 PM',
    image: STITCH_ASSETS.programStrength,
    shortDescription:
      'Structured compound lifting focused on progressive overload, squat, bench, deadlift mechanics, and raw force production.',
    overview:
      'Our flagship Strength Training track centers around competition-grade power racks, calibrated plates, and structured 4-week mesocycles. Coaches guide bracing, bar path efficiency, and safe load progression.',
    highlights: [
      'Competition power racks & calibrated Olympic barbells',
      'Structured linear and undulating progression blocks',
      'Technique feedback on squat, bench, deadlift, and overhead press',
      'Accessory hypertrophy work for joint resilience',
    ],
  },
  {
    slug: 'weight-loss',
    title: 'Weight Loss & Metabolic',
    category: 'Fat Loss & Conditioning',
    level: 'Beginner – Intermediate',
    duration: '45 Mins / Session',
    schedule: 'Mon – Sat · 7:00 AM, 6:30 PM',
    image: STITCH_ASSETS.programWeightLoss,
    shortDescription:
      'High-efficiency metabolic resistance circuits designed to maximize energy expenditure while preserving lean muscle mass.',
    overview:
      'Combining compound resistance movements with controlled metabolic intervals, this program emphasizes sustainable caloric output, cardiovascular stamina, and measurable body-composition habits.',
    highlights: [
      'Joint-friendly interval pacing scaled to your fitness level',
      'Kettlebell, dumbbell, and sled conditioning blocks',
      'Heart-rate zone guidance for steady fat oxidation',
      'Sustainable habit tracking without extreme crash routines',
    ],
  },
  {
    slug: 'muscle-building',
    title: 'Muscle Building',
    category: 'Hypertrophy',
    level: 'Intermediate – Advanced',
    duration: '60–75 Mins / Session',
    schedule: 'Daily Open Floor + Guided Splits',
    image: STITCH_ASSETS.programMuscle,
    shortDescription:
      'Targeted hypertrophy training utilizing mechanical tension, controlled tempo, and plate-loaded isolation machines.',
    overview:
      'Designed for lifters aiming to add lean mass symmetrically. Sessions pair heavy primary lifts with precision cable and plate-loaded movements to maximize stimulus-to-fatigue ratio.',
    highlights: [
      'Upper/Lower and Push/Pull/Legs split templates',
      'Plate-loaded machines, cable stacks, and dumbbells up to 60 kg',
      'Tempo and volume tracking for consistent hypertrophy',
      'Recovery and deload week guidance',
    ],
  },
  {
    slug: 'functional-fitness',
    title: 'Functional Fitness',
    category: 'Athletic Movement',
    level: 'All Levels',
    duration: '50 Mins / Session',
    schedule: 'Tue, Thu, Sat · 7:30 AM, 6:00 PM',
    image: STITCH_ASSETS.programFunctional,
    shortDescription:
      'Multi-planar movement, sled pushes, loaded carries, and rotational core work for real-world athletic durability.',
    overview:
      'Train across all planes of motion on our 30-meter indoor turf lane. Functional Fitness builds grip strength, hip mobility, core stability, and work capacity that transfers outside the gym.',
    highlights: [
      '30-meter indoor turf track with prowler sleds',
      'Battle ropes, plyo boxes, medicine balls, and sandbags',
      'Mobility warm-ups targeting hips, thoracic spine, and shoulders',
      'Team-paced conditioning finishers',
    ],
  },
  {
    slug: 'cardio-conditioning',
    title: 'Cardio Conditioning',
    category: 'Endurance & Engine',
    level: 'All Levels',
    duration: '45 Mins / Session',
    schedule: 'Mon, Wed, Fri · 6:30 AM, 7:00 PM',
    image: STITCH_ASSETS.programCardio,
    shortDescription:
      'Structured aerobic base building and anaerobic threshold intervals on rowers, assault bikes, and curved treadmills.',
    overview:
      'Build an unstoppable cardiovascular engine with polarized Zone 2 endurance sessions and crisp anaerobic sprints using Concept2 ergs, air bikes, and non-motorized sprint treads.',
    highlights: [
      'Concept2 RowErgs, SkiErgs, and assault air bikes',
      'Zone 2 aerobic capacity & VO2 max interval protocols',
      'Real-time split and wattage tracking',
      'Low-impact options for active recovery days',
    ],
  },
  {
    slug: 'personal-training',
    title: 'Personal Training',
    category: '1-on-1 Coaching',
    level: 'Tailored',
    duration: '60 Mins / Session',
    schedule: 'By Appointment',
    image: STITCH_ASSETS.programPersonal,
    shortDescription:
      'Dedicated 1-on-1 coaching with custom programming, biomechanical assessment, and accountability tailored to your goals.',
    overview:
      'Work directly with a certified RepForge coach. Every session is adapted to your movement screen, schedule, and performance milestones—whether you are preparing for your first barbell lift or a strength meet.',
    highlights: [
      'Comprehensive movement & mobility screening',
      '100% customized training block & progression log',
      'Direct form correction on every working set',
      'Flexible scheduling across morning and evening slots',
    ],
  },
];
