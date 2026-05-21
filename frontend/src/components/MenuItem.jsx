import React from 'react';
import { formatPrice } from '../utils/helpers';

const MenuItem = ({ item, onAddToCart, showButton = true }) => {
  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.item_name}</h3>
        {item.description && (
          <p className="text-sm text-gray-600 mb-2">{item.description}</p>
        )}
      </div>

      <div className="flex justify-between items-center mb-4">
        <span className="text-2xl font-bold text-primary">{formatPrice(item.price)}</span>
        {item.category && (
          <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded capitalize">
            {item.category}
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        {item.availability ? (
          <span className="badge badge-success">Available</span>
        ) : (
          <span className="badge badge-danger">Not Available</span>
        )}

        {showButton && item.availability && (
          <button
            onClick={() => onAddToCart(item)}
            className="btn btn-primary"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default MenuItem;
