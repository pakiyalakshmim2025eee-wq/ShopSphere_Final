
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ShoppingBag } from 'lucide-react';
import './Login.css';

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://https://shopsphere-final-2.onrender.com/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok || data.success !== true || !data.token) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        alert(data.message || 'Invalid email or password');
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      alert('Login successful!');
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      alert('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-logo">
          <ShoppingBag size={40} />
          <h1>ShopSphere</h1>
        </div>

        <h2>Welcome Back!</h2>

        <p className="login-description">
          Login to continue shopping with us.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="login-input">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="signup-text">
          Don't have an account?{' '}
          <Link to="/signup">Sign Up</Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
