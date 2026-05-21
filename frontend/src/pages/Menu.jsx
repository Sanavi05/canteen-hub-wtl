import React, { useState, useEffect } from 'react';
import { useCart } from '../hooks/useAuth';
import MenuItem from '../components/MenuItem';
import Loading from '../components/Loading';
import Error from '../components/Error';
import Success from '../components/Success';
import { menuAPI } from '../services/api';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      const response = await menuAPI.getMenu();
      setMenuItems(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    setSuccess(`${item.item_name} added to cart successfully!`);
    setTimeout(() => setSuccess(''), 3000);
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Our Menu</h1>

      <Error message={error} onDismiss={() => setError('')} />
      <Success message={success} onDismiss={() => setSuccess('')} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <MenuItem
            key={item._id}
            item={item}
            onAddToCart={handleAddToCart}
            showButton={true}
          />
        ))}
      </div>

      {menuItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No items available in the menu</p>
        </div>
      )}
    </div>
  );
};

export default Menu;
