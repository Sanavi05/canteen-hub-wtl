import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    order_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    coupon_code: {
      type: String,
      unique: true,
      required: true,
    },
    status: {
      type: String,
      enum: ['Active', 'Used', 'Expired'],
      default: 'Active',
    },
    expiry: {
      type: Date,
      required: true,
    },
    verified_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    verified_at: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Auto-expire coupons before returning
couponSchema.pre(/^find/, function (next) {
  const now = new Date();
  mongoose.model('Coupon').updateMany(
    { expiry: { $lt: now }, status: 'Active' },
    { status: 'Expired' }
  ).exec();
  next();
});

export default mongoose.model('Coupon', couponSchema);
