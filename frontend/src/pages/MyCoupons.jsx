import React, { useState, useEffect } from 'react';
import { couponsAPI } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { formatDateTime } from '../utils/helpers';

const MyCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const response = await couponsAPI.getUserCoupons();
      setCoupons(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load coupons');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Coupons</h1>

      <Error message={error} onDismiss={() => setError('')} />

      {coupons.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No coupons yet. Place an order to get one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coupons.map((coupon) => (
            <div key={coupon._id} className="card border-2 border-gray-300 hover:border-primary transition">
              <div className="flex justify-between items-start mb-4 pb-4 border-b">
                <div>
                  <h3 className="text-lg font-bold">Coupon Code</h3>
                  <p className="text-sm text-gray-600">Order #{coupon.order_id._id.slice(-8)}</p>
                </div>
                <StatusBadge status={coupon.status} />
              </div>

              <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center">
                <p className="text-xs text-gray-600 mb-1">Your Coupon Code</p>
                <p className="font-mono text-2xl font-bold text-primary break-all">{coupon.coupon_code}</p>
              </div>

              <div className="space-y-3 mb-4 pb-4 border-b">
                <div className="flex justify-between">
                  <span className="text-gray-600">Created On:</span>
                  <span className="font-semibold text-sm">{formatDateTime(coupon.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expires On:</span>
                  <span className="font-semibold text-sm">{formatDateTime(coupon.expiry)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time Slot:</span>
                  <span className="font-semibold text-sm">{coupon.order_id.time_slot}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(coupon.coupon_code);
                  alert('Coupon copied to clipboard!');
                }}
                className="btn btn-outline w-full"
              >
                Copy Code
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCoupons;
