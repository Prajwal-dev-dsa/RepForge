import mongoose from 'mongoose';

const membershipPlanSnapshotSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    subtitle: { type: String, default: '' },
    slug: { type: String, required: true },
    durationMonths: { type: Number, required: true },
    pricePaise: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
  },
  { _id: false }
);

const membershipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MembershipPlan',
      required: true,
    },
    planSnapshot: {
      type: membershipPlanSnapshotSchema,
      required: true,
    },
    paymentOrder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PaymentOrder',
      required: true,
    },
    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
      required: true,
    },
    startAt: {
      type: Date,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['scheduled', 'active', 'expired', 'cancelled'],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

membershipSchema.index({ paymentOrder: 1 }, { unique: true });
membershipSchema.index({ payment: 1 }, { unique: true });
membershipSchema.index({ user: 1, startAt: -1 });
membershipSchema.index({ user: 1, status: 1, expiresAt: 1 });

const Membership = mongoose.model('Membership', membershipSchema);

export default Membership;
