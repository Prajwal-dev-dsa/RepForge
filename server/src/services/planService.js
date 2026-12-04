import mongoose from 'mongoose';
import MembershipPlan from '../models/MembershipPlan.js';
import AuditLog from '../models/AuditLog.js';
import { AppError } from '../utils/AppError.js';

export async function listPublicPlans() {
  const plans = await MembershipPlan.find({ isActive: true }).sort({ displayOrder: 1, durationMonths: 1 });
  return plans.map((p) => p.toSafeJSON());
}

export async function getPublicPlan(identifier) {
  const query = mongoose.Types.ObjectId.isValid(identifier)
    ? { _id: identifier, isActive: true }
    : { slug: String(identifier).trim().toLowerCase(), isActive: true };

  const plan = await MembershipPlan.findOne(query);
  if (!plan) {
    throw new AppError('Membership plan not found or inactive.', 404, 'PLAN_NOT_FOUND');
  }
  return plan.toSafeJSON();
}

export async function listAllPlansAdmin() {
  const plans = await MembershipPlan.find().sort({ displayOrder: 1, durationMonths: 1 });
  return plans.map((p) => p.toSafeJSON());
}

export async function createPlanAdmin(payload, actorUserId) {
  const plan = await MembershipPlan.create({
    ...payload,
    slug: payload.slug.trim().toLowerCase(),
  });

  await AuditLog.create({
    actorUserId,
    action: 'PLAN_CREATED',
    targetType: 'MembershipPlan',
    targetId: plan._id.toString(),
    after: plan.toSafeJSON(),
  });

  return plan.toSafeJSON();
}

export async function updatePlanAdmin(planId, payload, actorUserId) {
  const existing = await MembershipPlan.findById(planId);
  if (!existing) {
    throw new AppError('Membership plan not found.', 404, 'PLAN_NOT_FOUND');
  }

  const before = existing.toSafeJSON();
  Object.assign(existing, payload);
  await existing.save();
  const after = existing.toSafeJSON();

  await AuditLog.create({
    actorUserId,
    action: 'PLAN_UPDATED',
    targetType: 'MembershipPlan',
    targetId: existing._id.toString(),
    before,
    after,
  });

  return after;
}

export async function setPlanStatusAdmin(planId, isActive, actorUserId) {
  const existing = await MembershipPlan.findById(planId);
  if (!existing) {
    throw new AppError('Membership plan not found.', 404, 'PLAN_NOT_FOUND');
  }

  const before = { isActive: existing.isActive };
  existing.isActive = Boolean(isActive);
  await existing.save();

  await AuditLog.create({
    actorUserId,
    action: existing.isActive ? 'PLAN_ACTIVATED' : 'PLAN_DEACTIVATED',
    targetType: 'MembershipPlan',
    targetId: existing._id.toString(),
    before,
    after: { isActive: existing.isActive },
  });

  return existing.toSafeJSON();
}
