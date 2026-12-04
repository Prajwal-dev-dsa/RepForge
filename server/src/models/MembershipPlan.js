import mongoose from 'mongoose';

const membershipPlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Plan name is required'],
      trim: true,
      maxlength: [80, 'Plan name must not exceed 80 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Plan slug is required'],
      trim: true,
      lowercase: true,
      maxlength: [100, 'Slug must not exceed 100 characters'],
    },
    subtitle: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Description must not exceed 500 characters'],
    },
    durationMonths: {
      type: Number,
      required: true,
      enum: {
        values: [1, 6, 12],
        message: 'Duration must be 1, 6, or 12 months',
      },
    },
    pricePaise: {
      type: Number,
      required: true,
      validate: {
        validator: (v) => Number.isInteger(v) && v > 0,
        message: 'Price in paise must be a positive integer',
      },
    },
    currency: {
      type: String,
      default: 'INR',
      uppercase: true,
      enum: ['INR'],
    },
    benefits: {
      type: [String],
      default: [],
    },
    highlightLabel: {
      type: String,
      trim: true,
      default: null,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

membershipPlanSchema.index({ slug: 1 }, { unique: true });
membershipPlanSchema.index({ isActive: 1, displayOrder: 1 });

membershipPlanSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    slug: this.slug,
    subtitle: this.subtitle,
    description: this.description,
    durationMonths: this.durationMonths,
    pricePaise: this.pricePaise,
    priceRupees: Math.round(this.pricePaise / 100),
    currency: this.currency,
    benefits: this.benefits,
    highlightLabel: this.highlightLabel,
    isFeatured: this.isFeatured,
    isActive: this.isActive,
    displayOrder: this.displayOrder,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const MembershipPlan = mongoose.model('MembershipPlan', membershipPlanSchema);

export default MembershipPlan;
