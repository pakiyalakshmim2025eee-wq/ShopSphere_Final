
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  User,
  Heart
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const handleSearch = (e) => {
    e.preventDefault();

    const searchValue = search.trim();

    if (!searchValue) {
      navigate('/products');
      return;
    }

    navigate(`/products?search=${encodeURIComponent(searchValue)}`);
  };

  return (
    <nav className="navbar">

      <div className="nav-logo">
        <Link to="/">ShopSphere</Link>
      </div>

      <form className="nav-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit" aria-label="Search products">
          <Search size={20} />
        </button>
      </form>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>

        {isLoggedIn && (
          <Link to="/my-orders">My Orders</Link>
        )}

        {!isLoggedIn && (
          <Link to="/login">Login</Link>
        )}
      </div>

      <div className="nav-icons">

        <button type="button" aria-label="Wishlist">
          <Heart size={22} />
        </button>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={23} />
          <span className="cart-count">{cartCount}</span>
        </Link>

        <Link to={isLoggedIn ? '/my-orders' : '/login'}>
          <User size={23} />
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;
