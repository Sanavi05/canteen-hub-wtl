import Coupon from '../models/Coupon.js';
import Order from '../models/Order.js';

export const verifyCoupon = async (req, res, next) => {
  try {
    const { coupon_code } = req.body;

    if (!coupon_code) {
      return res.status(400).json({ success: false, message: 'Please provide coupon code' });
    }

    const coupon = await Coupon.findOne({ coupon_code });

    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }

    // Check if expired
    if (new Date() > coupon.expiry) {
      coupon.status = 'Expired';
      await coupon.save();
      return res.status(400).json({ success: false, message: 'Coupon has expired' });
    }

    if (coupon.status === 'Used') {
      return res.status(400).json({ success: false, message: 'Coupon has already been used' });
    }

    if (coupon.status === 'Expired') {
      return res.status(400).json({ success: false, message: 'Coupon has expired' });
    }

    const order = await Order.findById(coupon.order_id).populate('user_id', 'name email');

    res.status(200).json({
      success: true,
      message: 'Coupon is valid',
      data: {
        coupon,
        order: {
          _id: order._id,
          total_price: order.total_price,
          final_price: order.final_price,
          time_slot: order.time_slot,
          items: order.items,
          user: order.user_id,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const markCouponAsUsed = async (req, res, next) => {
  try {
    const { coupon_code } = req.body;

    if (!coupon_code) {
      return res.status(400).json({ success: false, message: 'Please provide coupon code' });
    }

    const coupon = await Coupon.findOne({ coupon_code });

    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }

    if (coupon.status === 'Used') {
      return res.status(400).json({ success: false, message: 'Coupon already marked as used' });
    }

    coupon.status = 'Used';
    coupon.verified_by = req.user.id;
    coupon.verified_at = new Date();
    await coupon.save();

    const order = await Order.findByIdAndUpdate(coupon.order_id, { status: 'completed' }, { new: true });

    res.status(200).json({
      success: true,
      message: 'Coupon marked as used',
      data: { coupon, order },
    });
  } catch (error) {
    next(error);
  }
};

export const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find()
      .populate('order_id')
      .populate('verified_by', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: coupons });
  } catch (error) {
    next(error);
  }
};

export const getCouponsByUser = async (req, res, next) => {
  try {
    const coupons = await Coupon.find()
      .populate({
        path: 'order_id',
        match: { user_id: req.user.id },
      })
      .sort({ createdAt: -1 });

    const userCoupons = coupons.filter((c) => c.order_id !== null);

    res.status(200).json({ success: true, data: userCoupons });
  } catch (error) {
    next(error);
  }
};
