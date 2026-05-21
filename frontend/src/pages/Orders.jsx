import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { formatPrice, formatDateTime } from '../utils/helpers';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getOrders();
      setOrders(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      <Error message={error} onDismiss={() => setError('')} />

      {orders.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <div className="flex justify-between items-start mb-4 pb-4 border-b">
                <div>
                  <h3 className="text-lg font-bold">Order #{order._id.slice(-8)}</h3>
                  <p className="text-sm text-gray-600">{formatDateTime(order.created_at)}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b">
                <div>
                  <span className="text-sm text-gray-600">Time Slot</span>
                  <p className="font-semibold">{order.time_slot}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Total Items</span>
                  <p className="font-semibold">{order.items.length}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Subtotal</span>
                  <p className="font-semibold">{formatPrice(order.total_price)}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Final Price</span>
                  <p className="font-semibold text-primary text-lg">{formatPrice(order.final_price)}</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Items Ordered:</h4>
                <ul className="space-y-2 text-sm">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between text-gray-700">
                      <span>{item.item_name} x{item.quantity}</span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
