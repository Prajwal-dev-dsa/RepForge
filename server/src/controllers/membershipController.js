import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as membershipService from '../services/membershipService.js';

export const getMyMemberships = asyncHandler(async (req, res) => {
  const data = await membershipService.getMyMemberships(req.user._id);
  return sendSuccess(res, {
    message: 'Memberships retrieved.',
    data,
  });
});
