import React from 'react';
import { formatPrice } from '../utils/helpers';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="card flex justify-between items-center mb-4">
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.item_name}</h3>
        <p className="text-sm text-gray-600">{formatPrice(item.price)} each</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
            className="px-3 py-2 hover:bg-gray-100"
          >
            −
          </button>
          <span className="px-4 py-2 border-l border-r border-gray-300">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
            className="px-3 py-2 hover:bg-gray-100"
          >
            +
          </button>
        </div>

        <div className="w-24 text-right">
          <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
        </div>

        <button
          onClick={() => onRemove(item._id)}
          className="btn btn-danger py-1 px-3"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
