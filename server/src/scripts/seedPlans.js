import env from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import MembershipPlan from '../models/MembershipPlan.js';

const DEFAULT_PLANS = [
  {
    name: '1 Month',
    slug: '1-month-starter',
    subtitle: 'Starter Pass',
    durationMonths: 1,
    pricePaise: 49900,
    currency: 'INR',
    description: 'Ideal for short-term conditioning, visitors, or testing the RepForge floor.',
    highlightLabel: null,
    isFeatured: false,
    isActive: true,
    displayOrder: 1,
    benefits: [
      'Full access to strength & turf zones',
      'Locker room & shower access',
      '1 initial movement assessment',
      'Standard gym hours (5 AM – 11 PM)',
    ],
  },
  {
    name: '6 Months',
    slug: '6-months-half-yearly',
    subtitle: 'Half Yearly',
    durationMonths: 6,
    pricePaise: 249900,
    currency: 'INR',
    description: 'Built for consistent strength progression with optimal value per month.',
    highlightLabel: 'Most Popular',
    isFeatured: true,
    isActive: true,
    displayOrder: 2,
    benefits: [
      'Unlimited access to all training zones',
      'Dedicated programming onboarding',
      'Bi-monthly body composition check-ins',
      'Priority floor coaching support',
      'Save ₹495 compared to monthly billing',
    ],
  },
  {
    name: '12 Months',
    slug: '12-months-annual',
    subtitle: 'Annual Commitment',
    durationMonths: 12,
    pricePaise: 449900,
    currency: 'INR',
    description: 'Maximum value for dedicated athletes committing to year-round transformation.',
    highlightLabel: 'Best Value',
    isFeatured: false,
    isActive: true,
    displayOrder: 3,
    benefits: [
      'All 6-Month benefits included',
      '4 complimentary guest passes',
      'Quarterly 1-on-1 form & strength review',
      'Priority access to workshops & clinics',
      'Save ₹1,489 compared to monthly billing',
    ],
  },
];

async function seedPlans() {
  try {
    if (!env.mongodbUri) {
      throw new Error('MONGODB_URI is required to seed membership plans.');
    }

    await connectDatabase();

    let createdCount = 0;
    let skippedCount = 0;

    for (const planData of DEFAULT_PLANS) {
      const existing = await MembershipPlan.findOne({ slug: planData.slug });
      if (existing) {
        skippedCount += 1;
        continue;
      }
      await MembershipPlan.create(planData);
      createdCount += 1;
    }

    const total = await MembershipPlan.countDocuments();
    console.log(
      `[seed:plans] Completed: ${createdCount} created, ${skippedCount} already existed (skipped). Total plans in DB: ${total}.`
    );
  } catch (error) {
    console.error('[seed:plans] Failed:', error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

seedPlans();
