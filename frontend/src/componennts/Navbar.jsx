import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">User Data</Link>
      <div>
        {isLoggedIn ? (
          <button onClick={logout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">Logout</button>
        ) : (
          <Link to="/login" className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;