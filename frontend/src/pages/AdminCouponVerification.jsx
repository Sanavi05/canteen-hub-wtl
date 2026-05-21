import React, { useState } from 'react';
import { couponsAPI } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import Error from '../components/Error';
import Success from '../components/Success';
import { formatPrice, formatDateTime } from '../utils/helpers';

const AdminCouponVerification = () => {
  const [couponCode, setCouponCode] = useState('');
  const [couponData, setCouponData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [offlineMode, setOfflineMode] = useState(false);
  const [offlineCoupons, setOfflineCoupons] = useState(JSON.parse(localStorage.getItem('offlineCoupons') || '[]'));

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) {
      setError('Please enter a coupon code');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setCouponData(null);

      const response = await couponsAPI.verifyCoupon({ coupon_code: couponCode });
      setCouponData(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to verify coupon');
      setCouponData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsUsed = async () => {
    try {
      setLoading(true);
      await couponsAPI.markCouponAsUsed({ coupon_code: couponCode });
      setSuccess('Coupon marked as used successfully!');
      setCouponCode('');
      setCouponData(null);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to mark coupon as used');
    } finally {
      setLoading(false);
    }
  };

  const handleOfflineAdd = (code) => {
    if (!code.trim()) return;
    const newCode = {
      code,
      timestamp: new Date().toISOString(),
      synced: false,
    };
    const updated = [...offlineCoupons, newCode];
    setOfflineCoupons(updated);
    localStorage.setItem('offlineCoupons', JSON.stringify(updated));
    setCouponCode('');
    setSuccess('Coupon saved offline. Will sync when online.');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleSyncOffline = async () => {
    try {
      setLoading(true);
      for (const item of offlineCoupons.filter((c) => !c.synced)) {
        try {
          await couponsAPI.markCouponAsUsed({ coupon_code: item.code });
          item.synced = true;
        } catch {
          // Skip failed sync
        }
      }
      setOfflineCoupons(offlineCoupons);
      localStorage.setItem('offlineCoupons', JSON.stringify(offlineCoupons));
      setSuccess('Offline coupons synced successfully!');
    } catch (err) {
      setError('Failed to sync offline coupons');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Verify Coupons</h1>
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={offlineMode}
            onChange={(e) => setOfflineMode(e.target.checked)}
            className="mr-2"
          />
          <span className="font-medium">Offline Mode</span>
        </label>
      </div>

      <Error message={error} onDismiss={() => setError('')} />
      <Success message={success} onDismiss={() => setSuccess('')} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card mb-6">
            <h2 className="text-2xl font-bold mb-6">
              {offlineMode ? 'Record Coupon (Offline)' : 'Verify Coupon'}
            </h2>

            <form onSubmit={offlineMode ? (e) => { e.preventDefault(); handleOfflineAdd(couponCode); } : handleVerify}>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code"
                  className="input flex-1 font-mono uppercase"
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {offlineMode ? 'Record' : 'Verify'}
                </button>
              </div>
            </form>

            {!offlineMode && couponData && (
              <div className="bg-green-50 border border-green-300 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-800 mb-4">✓ Coupon Valid</h3>

                <div className="space-y-4 mb-6 pb-6 border-b border-green-300">
                  <div className="grid grid-cols-2">
                    <div>
                      <span className="text-sm text-gray-700">Coupon Code:</span>
                      <p className="font-mono text-lg font-bold">{couponData.coupon.coupon_code}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-700">Status:</span>
                      <p className="font-bold"><StatusBadge status={couponData.coupon.status} /></p>
                    </div>
                  </div>

                  <div>
                    <span className="text-sm text-gray-700">Customer Name:</span>
                    <p className="font-semibold">{couponData.order.user.name}</p>
                  </div>

                  <div>
                    <span className="text-sm text-gray-700">Time Slot:</span>
                    <p className="font-semibold">{couponData.order.time_slot}</p>
                  </div>

                  <div>
                    <span className="text-sm text-gray-700">Order Amount:</span>
                    <p className="font-semibold text-primary">{formatPrice(couponData.order.final_price)}</p>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded mb-6">
                  <h4 className="font-bold text-sm mb-2">Items Ordered:</h4>
                  <ul className="text-sm space-y-1">
                    {couponData.order.items.map((item, idx) => (
                      <li key={idx}>{item.item_name} x{item.quantity}</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={handleMarkAsUsed}
                  className="btn btn-secondary w-full"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Mark as Used & Complete Order'}
                </button>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="card">
            <h3 className="text-xl font-bold mb-4">ℹ️ Verification Guide</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <p><strong>1.</strong> Ask customer for coupon code</p>
              <p><strong>2.</strong> Enter code and click Verify</p>
              <p><strong>3.</strong> Confirm customer details</p>
              <p><strong>4.</strong> Click "Mark as Used"</p>
              <p><strong>5.</strong> Complete the transaction</p>
            </div>
          </div>

          {offlineMode && (
            <div className="card mt-6 bg-yellow-50 border border-yellow-300">
              <h3 className="text-lg font-bold text-yellow-800 mb-4">Offline Mode</h3>
              <p className="text-sm text-yellow-800 mb-4">
                You are in offline mode. Coupons will be saved locally and synced when online.
              </p>
              <div className="mb-4">
                <p className="text-xs text-yellow-700 mb-2">
                  Recorded coupons: {offlineCoupons.length}
                </p>
                <div className="bg-white rounded p-3 max-h-40 overflow-y-auto text-xs">
                  {offlineCoupons.map((item, idx) => (
                    <div key={idx} className="py-1 border-b last:border-0">
                      <span className="font-mono">{item.code}</span>
                      {!item.synced && <span className="text-yellow-600 ml-2">⚠ Not synced</span>}
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={handleSyncOffline}
                className="btn btn-primary w-full"
                disabled={loading || offlineCoupons.every((c) => c.synced)}
              >
                Sync Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCouponVerification;
