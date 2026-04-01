import express from 'express';
const router = express.Router();
import {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '../controllers/employees.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router
  .route('/')
  .get(authorize('admin', 'manager', 'hr'), getAllEmployees)
  .post(authorize('admin', 'hr'), createEmployee);

router
  .route('/:id')
  .get(getEmployeeById)
  .put(authorize('admin', 'hr'), updateEmployee)
  .delete(authorize('admin', 'hr'), deleteEmployee);

export default router;
