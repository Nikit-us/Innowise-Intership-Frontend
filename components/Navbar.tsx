import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearTokens, getAccessToken } from '../utils/auth';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!getAccessToken();

  const handleLogout = () => {
    clearTokens();
    navigate('/login');
  };

  if (!isLoggedIn) return null;

  return (
    <nav className="bg-primary text-white shadow-md mb-8">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/orders" className="text-xl font-bold">MicroShop</Link>
        <div className="flex gap-4">
          <Link to="/orders" className="hover:text-gray-200">Orders</Link>
          <Link to="/payments" className="hover:text-gray-200">Payments</Link>
          <button 
            onClick={handleLogout} 
            className="bg-secondary hover:bg-red-700 px-3 py-1 rounded text-sm transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;