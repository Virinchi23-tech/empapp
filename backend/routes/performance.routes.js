import express from 'express';
const router = express.Router();
import { calculatePerformance, getMyPerformance, getAllPerformance } from '../controllers/performance.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router.post('/calculate', authorize('admin', 'manager', 'hr'), calculatePerformance);
router.get('/my', getMyPerformance);
router.get('/all', authorize('admin', 'manager', 'hr'), getAllPerformance);

export default router;
