import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useAuth';
import { ordersAPI } from '../services/api';
import Error from '../components/Error';
import { formatPrice } from '../utils/helpers';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, discountCode, discountAmount, getTotalPrice, clearCart } = useCart();
  const [timeSlot, setTimeSlot] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const timeSlots = [
    '12:00-12:30',
    '12:30-1:00',
    '1:00-1:15',
    '1:15-1:30',
    '1:30-1:45',
    '1:45-2:00',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!timeSlot) {
      setError('Please select a time slot');
      return;
    }

    try {
      setLoading(true);
      const orderItems = cart.map((item) => ({
        item_id: item._id,
        item_name: item.item_name,
        quantity: item.quantity,
        price: item.price,
      }));

      const orderData = {
        items: orderItems,
        time_slot: timeSlot,
        discount_code: discountCode,
      };

      const response = await ordersAPI.createOrder(orderData);

      // Store order and coupon details for confirmation page
      localStorage.setItem('lastOrder', JSON.stringify(response.data.data.order));
      localStorage.setItem('lastCoupon', response.data.data.coupon);

      clearCart();
      navigate('/order-confirmation');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('/menu')}
            className="btn btn-primary"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  const totalPrice = getTotalPrice();
  const finalPrice = totalPrice - discountAmount;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <Error message={error} onDismiss={() => setError('')} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            <div className="card mb-6">
              <h2 className="text-2xl font-bold mb-6">Select Time Slot</h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {timeSlots.map((slot) => (
                  <label key={slot} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="timeSlot"
                      value={slot}
                      checked={timeSlot === slot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="mr-2"
                    />
                    <span className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                      {slot}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="card mb-6">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item._id} className="flex justify-between">
                    <span>
                      {item.item_name} x{item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-300 mt-6 pt-6 space-y-2 text-lg font-bold">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount:</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-primary text-xl">
                  <span>Total:</span>
                  <span>{formatPrice(finalPrice)}</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-secondary w-full text-lg py-3"
              disabled={loading || !timeSlot}
            >
              {loading ? 'Processing...' : 'Place Order & Get Coupon'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="card sticky top-20">
            <h3 className="text-xl font-bold mb-4">Important</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Please arrive within your selected time slot</li>
              <li>✓ You will receive a unique coupon ID for verification</li>
              <li>✓ Keep your coupon safe for admin verification</li>
              <li>✓ Coupons are valid for 7 days</li>
              <li>✓ Show your coupon to the admin to complete the transaction</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
