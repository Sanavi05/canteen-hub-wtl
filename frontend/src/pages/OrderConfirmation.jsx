import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatPrice, formatDateTime } from '../utils/helpers';

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    const lastOrder = localStorage.getItem('lastOrder');
    const lastCoupon = localStorage.getItem('lastCoupon');

    if (lastOrder && lastCoupon) {
      setOrder(JSON.parse(lastOrder));
      setCoupon(lastCoupon);
    } else {
      navigate('/menu');
    }
  }, [navigate]);

  if (!order || !coupon) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="card text-center mb-6 border-2 border-green-500">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-4xl font-bold text-green-600 mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Your order has been successfully placed</p>
        </div>

        <div className="card mb-6">
          <h2 className="text-2xl font-bold mb-6">Your Coupon Code</h2>
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 text-center mb-4">
            <p className="text-sm text-gray-600 mb-2">Coupon ID:</p>
            <p className="text-4xl font-bold text-primary tracking-wide break-all">{coupon}</p>
            <p className="text-xs text-gray-500 mt-2">Save this code for verification</p>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(coupon);
              alert('Coupon copied to clipboard!');
            }}
            className="btn btn-outline w-full"
          >
            Copy Coupon
          </button>
        </div>

        <div className="card mb-6">
          <h2 className="text-2xl font-bold mb-6">Order Details</h2>

          <div className="space-y-4 mb-6 pb-6 border-b border-gray-300">
            <div className="flex justify-between">
              <span className="text-gray-600">Order ID:</span>
              <span className="font-semibold">{order._id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time Slot:</span>
              <span className="font-semibold">{order.time_slot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Ordered At:</span>
              <span className="font-semibold">{formatDateTime(order.created_at)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="badge badge-info">{order.status}</span>
            </div>
          </div>

          <h3 className="font-bold mb-4">Items:</h3>
          <div className="space-y-2 mb-6 pb-6 border-b border-gray-300">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between">
                <span>
                  {item.item_name} x{item.quantity}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>{formatPrice(order.total_price)}</span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount:</span>
                <span>-{formatPrice(order.discount_amount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-primary">
              <span>Total:</span>
              <span>{formatPrice(order.final_price)}</span>
            </div>
          </div>
        </div>

        <div className="card bg-yellow-50 border-l-4 border-yellow-500 mb-6">
          <h3 className="font-bold text-yellow-800 mb-3">⚠️ Next Steps</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-yellow-800">
            <li>Arrive at the canteen within your selected time slot</li>
            <li>Show your coupon code to the admin for verification</li>
            <li>Admin will scan/verify your coupon and mark it as used</li>
            <li>Collect your order after verification</li>
          </ol>
        </div>

        <div className="card bg-blue-50 border-l-4 border-blue-500">
          <h3 className="font-bold text-blue-800 mb-3">ℹ️ Important Information</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Your coupon is valid for 7 days from the order date</li>
            <li>• Each coupon can only be used once</li>
            <li>• Please keep your coupon safe</li>
            <li>• You can view your coupons anytime in "My Coupons" section</li>
          </ul>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={() => navigate('/orders')}
            className="btn btn-primary flex-1"
          >
            View All Orders
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="btn btn-secondary flex-1"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
