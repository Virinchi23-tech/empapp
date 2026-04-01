import express from 'express';
const router = express.Router();
import { scheduleMeeting, getMyMeetings, getAllMeetings } from '../controllers/meetings.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router.post('/schedule', authorize('admin', 'manager', 'hr'), scheduleMeeting);
router.get('/my', getMyMeetings);
router.get('/all', authorize('admin', 'manager', 'hr'), getAllMeetings);

export default router;
