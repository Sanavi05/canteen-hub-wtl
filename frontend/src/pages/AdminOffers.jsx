import React, { useState, useEffect } from 'react';
import { offersAPI } from '../services/api';
import Loading from '../components/Loading';
import Error from '../components/Error';
import Success from '../components/Success';
import { formatDateTime, formatPrice } from '../utils/helpers';

const AdminOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    code: '',
    discount_type: 'percentage',
    value: '',
    description: '',
    expiry: '',
    max_uses: '',
    is_active: true,
  });

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const response = await offersAPI.getOffers();
      setOffers(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load offers');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        value: parseFloat(formData.value),
        max_uses: formData.max_uses ? parseInt(formData.max_uses) : null,
      };

      if (editingId) {
        await offersAPI.updateOffer(editingId, data);
        setSuccess('Offer updated successfully');
      } else {
        await offersAPI.createOffer(data);
        setSuccess('Offer created successfully');
      }

      setFormData({
        code: '',
        discount_type: 'percentage',
        value: '',
        description: '',
        expiry: '',
        max_uses: '',
        is_active: true,
      });
      setShowForm(false);
      setEditingId(null);
      fetchOffers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save offer');
    }
  };

  const handleEdit = (offer) => {
    setFormData({
      code: offer.code,
      discount_type: offer.discount_type,
      value: offer.value.toString(),
      description: offer.description,
      expiry: offer.expiry.split('T')[0],
      max_uses: offer.max_uses ? offer.max_uses.toString() : '',
      is_active: offer.is_active,
    });
    setEditingId(offer._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this offer?')) {
      try {
        await offersAPI.deleteOffer(id);
        setSuccess('Offer deleted successfully');
        fetchOffers();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete offer');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Manage Offers</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (editingId) {
              setEditingId(null);
              setFormData({
                code: '',
                discount_type: 'percentage',
                value: '',
                description: '',
                expiry: '',
                max_uses: '',
                is_active: true,
              });
            }
          }}
          className="btn btn-primary"
        >
          {showForm ? 'Close Form' : 'Create Offer'}
        </button>
      </div>

      <Error message={error} onDismiss={() => setError('')} />
      <Success message={success} onDismiss={() => setSuccess('')} />

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Offer' : 'Create New Offer'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="code" className="block text-gray-700 font-medium mb-2">
                  Offer Code
                </label>
                <input
                  type="text"
                  id="code"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  className="input uppercase"
                  placeholder="e.g., SAVE20"
                  required
                  disabled={editingId}
                />
              </div>
              <div>
                <label htmlFor="discount_type" className="block text-gray-700 font-medium mb-2">
                  Discount Type
                </label>
                <select name="discount_type" value={formData.discount_type} onChange={handleChange} className="input">
                  <option value="percentage">Percentage (%)</option>
                  <option value="flat">Flat Amount</option>
                </select>
              </div>
              <div>
                <label htmlFor="value" className="block text-gray-700 font-medium mb-2">
                  Discount Value
                </label>
                <input
                  type="number"
                  id="value"
                  name="value"
                  value={formData.value}
                  onChange={handleChange}
                  className="input"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label htmlFor="max_uses" className="block text-gray-700 font-medium mb-2">
                  Max Uses (Leave empty for unlimited)
                </label>
                <input
                  type="number"
                  id="max_uses"
                  name="max_uses"
                  value={formData.max_uses}
                  onChange={handleChange}
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="expiry" className="block text-gray-700 font-medium mb-2">
                  Expiry Date
                </label>
                <input
                  type="date"
                  id="expiry"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Status</label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Active</span>
                </label>
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block text-gray-700 font-medium mb-2">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input"
                rows="3"
              />
            </div>
            <div className="flex gap-4">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Offer' : 'Create Offer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({
                    code: '',
                    discount_type: 'percentage',
                    value: '',
                    description: '',
                    expiry: '',
                    max_uses: '',
                    is_active: true,
                  });
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {offers.map((offer) => {
          const isExpired = new Date(offer.expiry) < new Date();
          const utilizationPercentage = offer.max_uses ? Math.round((offer.used_count / offer.max_uses) * 100) : 0;

          return (
            <div key={offer._id} className={`card ${isExpired ? 'bg-gray-50 opacity-75' : ''}`}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 pb-4 border-b">
                <div>
                  <span className="text-xs text-gray-600">Code</span>
                  <p className="font-bold text-lg">{offer.code}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Discount</span>
                  <p className="font-semibold">
                    {offer.discount_type === 'percentage' ? `${offer.value}%` : formatPrice(offer.value)}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Status</span>
                  <p>
                    <span
                      className={`badge ${
                        offer.is_active && !isExpired ? 'badge-success' : 'badge-danger'
                      }`}
                    >
                      {offer.is_active ? (isExpired ? 'Expired' : 'Active') : 'Inactive'}
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Used</span>
                  <p className="font-semibold">
                    {offer.used_count}
                    {offer.max_uses ? ` / ${offer.max_uses}` : ' ∞'}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Expires</span>
                  <p className="font-semibold">{formatDateTime(offer.expiry)}</p>
                </div>
              </div>

              {offer.max_uses && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Usage:</span>
                    <span>{utilizationPercentage}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${utilizationPercentage}%` }}
                    />
                  </div>
                </div>
              )}

              {offer.description && (
                <div className="mb-4 text-sm text-gray-700 bg-gray-50 p-3 rounded">
                  {offer.description}
                </div>
              )}

              <div className="flex gap-2">
                <button onClick={() => handleEdit(offer)} className="btn btn-primary flex-1">
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(offer._id)}
                  className="btn btn-danger flex-1"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {offers.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No offers created yet</p>
        </div>
      )}
    </div>
  );
};

export default AdminOffers;
