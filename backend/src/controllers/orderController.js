import Order from '../models/Order.js';
import Coupon from '../models/Coupon.js';
import Offer from '../models/Offer.js';

export const createOrder = async (req, res, next) => {
  try {
    const { items, time_slot, discount_code } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Please provide items' });
    }

    if (!time_slot) {
      return res.status(400).json({ success: false, message: 'Please select a time slot' });
    }

    let total_price = 0;
    items.forEach((item) => {
      total_price += item.price * item.quantity;
    });

    let discount_amount = 0;
    let final_price = total_price;

    if (discount_code) {
      const offer = await Offer.findOne({ code: discount_code.toUpperCase(), is_active: true });

      if (!offer) {
        return res.status(400).json({ success: false, message: 'Invalid discount code' });
      }

      if (new Date() > offer.expiry) {
        return res.status(400).json({ success: false, message: 'Discount code expired' });
      }

      if (offer.max_uses && offer.used_count >= offer.max_uses) {
        return res.status(400).json({ success: false, message: 'Discount code limit reached' });
      }

      if (offer.discount_type === 'percentage') {
        discount_amount = (total_price * offer.value) / 100;
      } else {
        discount_amount = offer.value;
      }

      final_price = total_price - discount_amount;
      await Offer.findByIdAndUpdate(offer._id, { used_count: offer.used_count + 1 });
    }

    const order = await Order.create({
      user_id: req.user.id,
      items,
      total_price,
      time_slot,
      discount_code: discount_code || null,
      discount_amount,
      final_price,
    });

    // Generate coupon
    const couponCode = `CNTN${Date.now()}${Math.floor(Math.random() * 10000)}`;
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7); // Valid for 7 days

    const coupon = await Coupon.create({
      order_id: order._id,
      coupon_code: couponCode,
      expiry: expiryDate,
    });

    res.status(201).json({
      success: true,
      data: {
        order,
        coupon: coupon.coupon_code,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const query = req.user.role === 'user' ? { user_id: req.user.id } : {};

    const orders = await Order.find(query)
      .populate('user_id', 'name email')
      .populate('items.item_id', 'item_name')
      .sort({ created_at: -1 });

    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user_id', 'name email')
      .populate('items.item_id', 'item_name');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check if user is owner or admin
    if (req.user.role !== 'admin' && order.user_id._id.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const coupon = await Coupon.findOne({ order_id: order._id });

    res.status(200).json({ success: true, data: { order, coupon } });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const getDashboardStats = async (req, res, next) => {
  try {
    const totalOrders = await Order.countDocuments();

    const ordersByTimeSlot = await Order.aggregate([
      {
        $group: {
          _id: '$time_slot',
          count: { $sum: 1 },
        },
      },
    ]);

    const popularItems = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.item_name',
          totalOrdered: { $sum: '$items.quantity' },
        },
      },
      { $sort: { totalOrdered: -1 } },
      { $limit: 5 },
    ]);

    const totalRevenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          revenue: { $sum: '$final_price' },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalOrders,
        ordersByTimeSlot,
        popularItems,
        totalRevenue: totalRevenue[0]?.revenue || 0,
      },
    });
  } catch (error) {
    next(error);
  }
};
