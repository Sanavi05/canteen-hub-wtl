import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated && user?.role === 'admin') {
      navigate('/admin/dashboard');
    } else if (isAuthenticated && user?.role === 'user') {
      navigate('/menu');
    }
  }, [isAuthenticated, user, navigate]);

  if (isAuthenticated) {
    return null; // Redirect in progress
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4">🍽️</div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Canteen Hub
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Digital Coupon Management System for Canteen Ordering
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-16">
          <Link to="/login" className="btn btn-primary text-lg px-8 py-3">
            Login
          </Link>
          <Link to="/register" className="btn btn-secondary text-lg px-8 py-3">
            Register
          </Link>
        </div>

        {/* Feature Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="card">
            <div className="text-4xl mb-4">🛒</div>
            <h3 className="text-2xl font-bold mb-3">Easy Ordering</h3>
            <p className="text-gray-600">
              Browse our menu, add items to cart, and checkout in minutes with our easy-to-use platform.
            </p>
          </div>

          <div className="card">
            <div className="text-4xl mb-4">🎟️</div>
            <h3 className="text-2xl font-bold mb-3">Unique Coupons</h3>
            <p className="text-gray-600">
              Receive a unique coupon ID for every order. Show it to the admin for instant verification.
            </p>
          </div>

          <div className="card">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-2xl font-bold mb-3">Great Discounts</h3>
            <p className="text-gray-600">
              Apply discount codes at checkout and save money on your favorite canteen items.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-20 bg-blue-50 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-bold mb-2">Register</h4>
              <p className="text-sm text-gray-600">Create your account with email and password</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-bold mb-2">Order</h4>
              <p className="text-sm text-gray-600">Browse menu and add items to your cart</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-bold mb-2">Get Coupon</h4>
              <p className="text-sm text-gray-600">Receive unique coupon ID after checkout</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-bold mb-2">Verify</h4>
              <p className="text-sm text-gray-600">Show coupon to admin and collect order</p>
            </div>
          </div>
        </div>

        {/* Admin Access */}
        <div className="mt-20 bg-yellow-50 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Admin Features</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Admins have access to a comprehensive dashboard for managing menu items, orders, discounts, and coupon verification.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <div>
                <h4 className="font-bold">Dashboard</h4>
                <p className="text-gray-600">View analytics and statistics</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div>
                <h4 className="font-bold">Coupon Verification</h4>
                <p className="text-gray-600">Verify and manage coupons</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div>
                <h4 className="font-bold">Menu Management</h4>
                <p className="text-gray-600">Add, edit, delete items</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Join our canteen ordering system today and enjoy hassle-free food ordering
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/register" className="btn btn-secondary text-lg px-8 py-3">
              Sign Up Now
            </Link>
            <Link to="/login" className="btn btn-outline text-lg px-8 py-3">
              I Already Have an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
