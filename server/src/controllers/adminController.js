import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as adminService from '../services/adminService.js';
import * as planService from '../services/planService.js';
import * as paymentService from '../services/paymentService.js';

export const getOverview = asyncHandler(async (_req, res) => {
  const overview = await paymentService.getAdminOverviewMetrics();
  return sendSuccess(res, {
    message: 'Admin overview metrics retrieved.',
    data: overview,
  });
});

export const listMembers = asyncHandler(async (req, res) => {
  const result = await adminService.listMembers(req.query);
  return sendSuccess(res, {
    message: 'Members retrieved.',
    data: result,
  });
});

export const getMember = asyncHandler(async (req, res) => {
  const member = await adminService.getMemberById(req.params.userId);
  return sendSuccess(res, {
    message: 'Member retrieved.',
    data: { member },
  });
});

export const listPlans = asyncHandler(async (_req, res) => {
  const plans = await planService.listAllPlansAdmin();
  return sendSuccess(res, {
    message: 'All membership plans retrieved.',
    data: { plans },
  });
});

export const createPlan = asyncHandler(async (req, res) => {
  const plan = await planService.createPlanAdmin(req.body, req.user._id);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Membership plan created.',
    data: { plan },
  });
});

export const updatePlan = asyncHandler(async (req, res) => {
  const plan = await planService.updatePlanAdmin(req.params.planId, req.body, req.user._id);
  return sendSuccess(res, {
    message: 'Membership plan updated.',
    data: { plan },
  });
});

export const setPlanStatus = asyncHandler(async (req, res) => {
  const plan = await planService.setPlanStatusAdmin(
    req.params.planId,
    req.body.isActive,
    req.user._id
  );
  return sendSuccess(res, {
    message: `Plan ${plan.isActive ? 'activated' : 'deactivated'}.`,
    data: { plan },
  });
});

export const listTransactions = asyncHandler(async (req, res) => {
  const result = await paymentService.getAdminTransactions(req.query);
  return sendSuccess(res, {
    message: 'Transactions retrieved.',
    data: result,
  });
});
