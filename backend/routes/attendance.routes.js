import express from 'express';
const router = express.Router();
import { checkIn, checkOut, getAllAttendance } from '../controllers/attendance.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router.post('/checkin', checkIn);
router.post('/checkout', checkOut);
router.get('/', authorize('admin', 'manager', 'hr'), getAllAttendance);

export default router;
