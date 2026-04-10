import express from 'express';
import { 
  getApplications, 
  createApplication, 
  updateApplication, 
  deleteApplication 
} from '../controllers/applicationController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// All routes here require a valid JWT token
router.use(protect);

router.get('/', getApplications);
router.post('/', createApplication);
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

export default router;