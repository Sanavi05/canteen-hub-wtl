import express from 'express';
import {
  createOffer,
  getOffers,
  getActiveOffers,
  updateOffer,
  deleteOffer,
  validateOffer,
} from '../controllers/offerController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/active', getActiveOffers);
router.post('/validate', validateOffer);

// Protected routes
router.use(protect);

// Admin only routes
router.post('/', authorize('admin'), createOffer);
router.get('/', authorize('admin'), getOffers);
router.put('/:id', authorize('admin'), updateOffer);
router.delete('/:id', authorize('admin'), deleteOffer);

export default router;
