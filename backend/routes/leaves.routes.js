import express from 'express';
const router = express.Router();
import { requestLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } from '../controllers/leaves.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router.post('/request', requestLeave);
router.get('/my', getMyLeaves);
router.get('/all', authorize('admin', 'manager', 'hr'), getAllLeaves);
router.put('/status', authorize('admin', 'manager', 'hr'), updateLeaveStatus);

export default router;
