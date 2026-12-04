import { Router } from 'express';
import * as membershipController from '../controllers/membershipController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/me', membershipController.getMyMemberships);

export default router;
