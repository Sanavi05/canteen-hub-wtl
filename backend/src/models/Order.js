import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        item_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Menu',
        },
        item_name: String,
        quantity: {
          type: Number,
          min: 1,
        },
        price: Number,
      },
    ],
    total_price: {
      type: Number,
      required: true,
      min: 0,
    },
    time_slot: {
      type: String,
      required: true,
      enum: ['1:00-1:15', '1:15-1:30', '1:30-1:45', '1:45-2:00', '12:00-12:30', '12:30-1:00'],
    },
    discount_code: {
      type: String,
      default: null,
    },
    discount_amount: {
      type: Number,
      default: 0,
    },
    final_price: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'ready', 'completed', 'cancelled'],
      default: 'pending',
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
