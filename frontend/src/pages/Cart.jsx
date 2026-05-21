import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useAuth';
import CartItem from '../components/CartItem';
import DiscountCodeInput from '../components/DiscountCodeInput';
import { formatPrice } from '../utils/helpers';
import { offersAPI } from '../services/api';
import Error from '../components/Error';
import Success from '../components/Success';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice, setDiscountCode, setDiscountAmount, discountAmount } = useCart();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleApplyDiscount = async (code) => {
    try {
      setLoading(true);
      setError('');
      const response = await offersAPI.validateOffer({ code });
      const offer = response.data.data;

      let discount = 0;
      if (offer.discount_type === 'percentage') {
        discount = (getTotalPrice() * offer.value) / 100;
      } else {
        discount = offer.value;
      }

      setDiscountCode(code);
      setDiscountAmount(discount);
      setSuccess(`Discount applied! You saved ${formatPrice(discount)}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid discount code');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  const totalPrice = getTotalPrice();
  const finalPrice = totalPrice - discountAmount;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('/menu')}
            className="btn btn-primary"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <Error message={error} onDismiss={() => setError('')} />
      <Success message={success} onDismiss={() => setSuccess('')} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {cart.map((item) => (
            <CartItem
              key={item._id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}

          <button
            onClick={() => clearCart()}
            className="btn btn-danger mt-4"
          >
            Clear Cart
          </button>
        </div>

        <div>
          <div className="card sticky top-20">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>

            <div className="space-y-3 mb-6 pb-6 border-b border-gray-300">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold">{formatPrice(totalPrice)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount:</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-primary">{formatPrice(finalPrice)}</span>
              </div>
            </div>

            <DiscountCodeInput onApply={handleApplyDiscount} loading={loading} />

            <button
              onClick={handleCheckout}
              className="btn btn-secondary w-full mt-6"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate('/menu')}
              className="btn btn-outline w-full mt-2"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
