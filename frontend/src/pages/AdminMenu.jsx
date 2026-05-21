import React, { useState, useEffect } from 'react';
import { menuAPI } from '../services/api';
import MenuItem from '../components/MenuItem';
import Loading from '../components/Loading';
import Error from '../components/Error';
import Success from '../components/Success';

const AdminMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    item_name: '',
    price: '',
    availability: true,
    description: '',
    category: 'lunch',
  });

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await menuAPI.getMenu();
      setItems(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load menu items');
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
      const data = { ...formData, price: parseFloat(formData.price) };

      if (editingId) {
        await menuAPI.updateMenuItem(editingId, data);
        setSuccess('Item updated successfully');
      } else {
        await menuAPI.createMenuItem(data);
        setSuccess('Item created successfully');
      }

      setFormData({ item_name: '', price: '', availability: true, description: '', category: 'lunch' });
      setShowForm(false);
      setEditingId(null);
      fetchMenuItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save item');
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        await menuAPI.deleteMenuItem(id);
        setSuccess('Item deleted successfully');
        fetchMenuItems();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete item');
      }
    }
  };

  const handleToggleAvailability = async (id) => {
    try {
      await menuAPI.toggleAvailability(id);
      fetchMenuItems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to toggle availability');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Manage Menu</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (editingId) {
              setEditingId(null);
              setFormData({ item_name: '', price: '', availability: true, description: '', category: 'lunch' });
            }
          }}
          className="btn btn-primary"
        >
          {showForm ? 'Close Form' : 'Add New Item'}
        </button>
      </div>

      <Error message={error} onDismiss={() => setError('')} />
      <Success message={success} onDismiss={() => setSuccess('')} />

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Item' : 'Add New Item'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="item_name" className="block text-gray-700 font-medium mb-2">
                  Item Name
                </label>
                <input
                  type="text"
                  id="item_name"
                  name="item_name"
                  value={formData.item_name}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label htmlFor="price" className="block text-gray-700 font-medium mb-2">
                  Price
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="input"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label htmlFor="category" className="block text-gray-700 font-medium mb-2">
                  Category
                </label>
                <select name="category" value={formData.category} onChange={handleChange} className="input">
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="snack">Snack</option>
                  <option value="beverage">Beverage</option>
                  <option value="dessert">Dessert</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Availability</label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="availability"
                    checked={formData.availability}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Available</span>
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
                {editingId ? 'Update Item' : 'Add Item'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({ item_name: '', price: '', availability: true, description: '', category: 'lunch' });
                }}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item._id}>
            <MenuItem item={item} showButton={false} />
            <div className="flex gap-2 mt-2">
              <button onClick={() => handleEdit(item)} className="btn btn-primary flex-1 py-2">
                Edit
              </button>
              <button
                onClick={() => handleToggleAvailability(item._id)}
                className={`btn flex-1 py-2 ${item.availability ? 'btn-danger' : 'btn-secondary'}`}
              >
                {item.availability ? 'Disable' : 'Enable'}
              </button>
              <button onClick={() => handleDelete(item._id)} className="btn btn-danger flex-1 py-2">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMenu;
