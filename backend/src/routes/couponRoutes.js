import express from 'express';
import {
  verifyCoupon,
  markCouponAsUsed,
  getCoupons,
  getCouponsByUser,
} from '../controllers/couponController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// User routes
router.post('/verify', verifyCoupon);
router.get('/user/my-coupons', getCouponsByUser);

// Admin routes
router.get('/', authorize('admin'), getCoupons);
router.post('/mark-used', authorize('admin'), markCouponAsUsed);

export default router;
