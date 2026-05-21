import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../services/api';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { formatPrice } from '../utils/helpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getDashboardStats();
      setStats(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      <Error message={error} onDismiss={() => setError('')} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <p className="text-sm opacity-90">Total Orders</p>
          <p className="text-4xl font-bold">{stats?.totalOrders || 0}</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <p className="text-sm opacity-90">Total Revenue</p>
          <p className="text-3xl font-bold">{formatPrice(stats?.totalRevenue || 0)}</p>
        </div>
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <p className="text-sm opacity-90">Avg Order Value</p>
          <p className="text-3xl font-bold">
            {stats?.totalOrders > 0
              ? formatPrice(stats.totalRevenue / stats.totalOrders)
              : '$0'}
          </p>
        </div>
        <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <p className="text-sm opacity-90">Time Slots Used</p>
          <p className="text-4xl font-bold">{stats?.ordersByTimeSlot?.length || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Orders by Time Slot</h2>
          <div className="space-y-4">
            {stats?.ordersByTimeSlot?.map((slot) => (
              <div key={slot._id} className="flex justify-between items-center pb-4 border-b last:border-b-0">
                <span className="font-semibold">{slot._id}</span>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 rounded-full px-4 py-2">
                    <span className="font-bold text-blue-800">{slot.count}</span>
                  </div>
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{
                        width: `${(slot.count / Math.max(...stats.ordersByTimeSlot.map((s) => s.count), 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-6">Top 5 Items</h2>
          <div className="space-y-4">
            {stats?.popularItems?.map((item, idx) => (
              <div key={item._id} className="flex justify-between items-center pb-4 border-b last:border-b-0">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <span className="font-semibold">{item._id}</span>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {item.totalOrdered} sold
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
