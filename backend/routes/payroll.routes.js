import express from 'express';
const router = express.Router();
import { getAllSalaries, getMySalary, generatePayroll, downloadPayslip } from '../controllers/payroll.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router.get('/my', getMySalary);
router.get('/all', authorize('admin', 'manager', 'hr'), getAllSalaries);
router.post('/generate', authorize('admin', 'hr'), generatePayroll);
router.get('/payslip/:id', downloadPayslip);

export default router;
