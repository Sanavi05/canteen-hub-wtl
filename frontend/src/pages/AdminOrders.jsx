import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { formatPrice, formatDateTime } from '../utils/helpers';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const statuses = ['pending', 'confirmed', 'ready', 'completed', 'cancelled'];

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

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateOrderStatus(orderId, { status: newStatus });
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order status');
    }
  };

  const filteredOrders = selectedStatus === 'all' ? orders : orders.filter((o) => o.status === selectedStatus);

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Manage Orders</h1>

      <Error message={error} onDismiss={() => setError('')} />

      <div className="mb-6 space-y-4">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedStatus('all')}
            className={`btn ${selectedStatus === 'all' ? 'btn-primary' : 'btn-outline'}`}
          >
            All Orders ({orders.length})
          </button>
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`btn ${selectedStatus === status ? 'btn-primary' : 'btn-outline'}`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} (
              {orders.filter((o) => o.status === status).length})
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No orders found</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order._id} className="card">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 pb-4 border-b">
                <div>
                  <span className="text-xs text-gray-600">Order ID</span>
                  <p className="font-semibold"># {order._id.slice(-8)}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Customer</span>
                  <p className="font-semibold">{order.user_id?.name || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Time Slot</span>
                  <p className="font-semibold">{order.time_slot}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Amount</span>
                  <p className="font-semibold text-primary">{formatPrice(order.final_price)}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Ordered</span>
                  <p className="font-semibold text-sm">{formatDateTime(order.created_at)}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4 pb-4 border-b">
                <div>
                  <h4 className="font-bold text-sm mb-2">Items:</h4>
                  <ul className="space-y-1 text-sm">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="text-gray-700">
                        {item.item_name} x{item.quantity}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-2">Status & Action:</h4>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={order.status} />
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                      className="input py-2 px-3"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {order.discount_amount > 0 && (
                <div className="bg-green-50 p-3 rounded text-sm text-green-800">
                  Discount Applied: {formatPrice(order.discount_amount)} | Code: {order.discount_code}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
