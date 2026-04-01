import express from 'express';
const router = express.Router();
import {
    getAllProjects,
    createProject,
    updateProject,
    deleteProject,
    assignEmployee,
    getProjectEmployees
} from '../controllers/projects.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

router.use(protect);

router.get('/', getAllProjects);
router.post('/', authorize('admin', 'manager', 'hr'), createProject);
router.put('/:id', authorize('admin', 'manager', 'hr'), updateProject);
router.delete('/:id', authorize('admin', 'manager', 'hr'), deleteProject);

router.get('/:id/employees', getProjectEmployees);
router.post('/assign', authorize('admin', 'manager', 'hr'), assignEmployee);

export default router;
