import { Router } from 'express';
import * as adminController from '../controllers/adminController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { listMembersQuerySchema, memberIdParamSchema } from '../validators/adminValidators.js';
import {
  createPlanSchema,
  planIdParamSchema,
  planStatusSchema,
  updatePlanSchema,
} from '../validators/planValidators.js';
import { adminTransactionsQuerySchema } from '../validators/paymentValidators.js';

const router = Router();

router.use(requireAuth, requireAdmin);

router.get('/overview', adminController.getOverview);
router.get('/members', validate(listMembersQuerySchema, 'query'), adminController.listMembers);
router.get('/members/:userId', validate(memberIdParamSchema, 'params'), adminController.getMember);

router.get('/plans', adminController.listPlans);
router.post('/plans', validate(createPlanSchema), adminController.createPlan);
router.patch(
  '/plans/:planId',
  validate(planIdParamSchema, 'params'),
  validate(updatePlanSchema),
  adminController.updatePlan
);
router.patch(
  '/plans/:planId/status',
  validate(planIdParamSchema, 'params'),
  validate(planStatusSchema),
  adminController.setPlanStatus
);

router.get(
  '/payments',
  validate(adminTransactionsQuerySchema, 'query'),
  adminController.listTransactions
);

export default router;
