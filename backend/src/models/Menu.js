import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema(
  {
    item_name: {
      type: String,
      required: [true, 'Please provide item name'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide price'],
      min: 0,
    },
    availability: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      enum: ['breakfast', 'lunch', 'snack', 'beverage', 'dessert'],
      default: 'lunch',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Menu', menuSchema);
