import mongoose from 'mongoose';

const planSnapshotSchema = new mongoose.Schema(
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

const paymentOrderSchema = new mongoose.Schema(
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
      type: planSnapshotSchema,
      required: true,
    },
    amountPaise: {
      type: Number,
      required: true,
      validate: {
        validator: (v) => Number.isInteger(v) && v > 0,
        message: 'Amount in paise must be a positive integer',
      },
    },
    currency: {
      type: String,
      default: 'INR',
      uppercase: true,
    },
    receipt: {
      type: String,
      required: true,
      unique: true,
    },
    razorpayOrderId: {
      type: String,
      default: null,
    },
    idempotencyKey: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['created', 'pending', 'paid', 'failed', 'verification_pending'],
      default: 'created',
    },
    failureCode: {
      type: String,
      default: null,
    },
    failureDescription: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

paymentOrderSchema.index({ razorpayOrderId: 1 }, { unique: true, sparse: true });
paymentOrderSchema.index({ user: 1, idempotencyKey: 1 }, { unique: true });
paymentOrderSchema.index({ user: 1, createdAt: -1 });
paymentOrderSchema.index({ status: 1, createdAt: -1 });

const PaymentOrder = mongoose.model('PaymentOrder', paymentOrderSchema);

export default PaymentOrder;
