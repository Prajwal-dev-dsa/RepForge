import { Router } from 'express';
import * as planController from '../controllers/planController.js';

const router = Router();

router.get('/', planController.listPublicPlans);
router.get('/:planId', planController.getPublicPlan);

export default router;
