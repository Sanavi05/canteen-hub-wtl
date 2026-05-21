import express from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getDashboardStats,
} from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// User routes
router.post('/', createOrder);
router.get('/', getOrders);
router.get('/:id', getOrderById);

// Admin routes
router.put('/:id/status', authorize('admin'), updateOrderStatus);
router.get('/admin/stats', authorize('admin'), getDashboardStats);

export default router;
