import express from 'express';
import { processJobAI } from '../controllers/aiController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/parse', protect, processJobAI);

export default router;