import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as planService from '../services/planService.js';

export const listPublicPlans = asyncHandler(async (_req, res) => {
  const plans = await planService.listPublicPlans();
  return sendSuccess(res, {
    message: 'Active membership plans retrieved.',
    data: { plans },
  });
});

export const getPublicPlan = asyncHandler(async (req, res) => {
  const plan = await planService.getPublicPlan(req.params.planId);
  return sendSuccess(res, {
    message: 'Membership plan retrieved.',
    data: { plan },
  });
});
