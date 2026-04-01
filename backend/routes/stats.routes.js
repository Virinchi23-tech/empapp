import express from 'express';
const router = express.Router();
import { getDashboardStats } from '../controllers/stats.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);
router.get('/', authorize('admin', 'manager', 'hr'), getDashboardStats);

export default router;
