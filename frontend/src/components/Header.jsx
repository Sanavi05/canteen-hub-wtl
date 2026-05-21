import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-primary text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🍽️ Canteen Hub
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <span className="text-sm">Welcome, {user.name}</span>
              <span className="text-xs bg-blue-900 px-3 py-1 rounded-full capitalize">
                {user.role}
              </span>

              {user.role === 'user' && (
                <>
                  <Link to="/menu" className="hover:text-blue-200">
                    Menu
                  </Link>
                  <Link to="/cart" className="hover:text-blue-200">
                    Cart
                  </Link>
                  <Link to="/orders" className="hover:text-blue-200">
                    Orders
                  </Link>
                  <Link to="/coupons" className="hover:text-blue-200">
                    My Coupons
                  </Link>
                </>
              )}

              {user.role === 'admin' && (
                <>
                  <Link to="/admin/dashboard" className="hover:text-blue-200">
                    Dashboard
                  </Link>
                  <Link to="/admin/menu" className="hover:text-blue-200">
                    Menu
                  </Link>
                  <Link to="/admin/orders" className="hover:text-blue-200">
                    Orders
                  </Link>
                  <Link to="/admin/coupons" className="hover:text-blue-200">
                    Verify Coupons
                  </Link>
                  <Link to="/admin/offers" className="hover:text-blue-200">
                    Offers
                  </Link>
                </>
              )}

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200">
                Login
              </Link>
              <Link to="/register" className="hover:text-blue-200">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
