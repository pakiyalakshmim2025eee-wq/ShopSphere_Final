
import React from 'react';
import { Link } from 'react-router-dom';

import {
  ShoppingBag,
  Share2,
  Camera,
  MessageCircle,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section footer-brand">

          <div className="footer-logo">
            <ShoppingBag size={28} />
            <h2>ShopSphere</h2>
          </div>

          <p>
            Your one-stop destination for quality products
            at the best prices. Shop smart, live better!
          </p>

          <div className="footer-social">

            <a href="#social" aria-label="Social media">
              <Share2 size={20} />
            </a>

            <a href="#photos" aria-label="Photos">
              <Camera size={20} />
            </a>

            <a href="#messages" aria-label="Messages">
              <MessageCircle size={20} />
            </a>

          </div>

        </div>

        {/* Quick Links */}
        <div className="footer-section">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/cart">Shopping Cart</Link>

          <Link to="/login">Login</Link>

        </div>

        {/* Customer Service */}
        <div className="footer-section">

          <h3>Customer Service</h3>

          <a href="#help">Help Center</a>

          <a href="#shipping">Shipping Information</a>

          <a href="#returns">Returns & Refunds</a>

          <a href="#privacy">Privacy Policy</a>

        </div>

        {/* Contact Section */}
        <div className="footer-section footer-contact">

          <h3>Contact Us</h3>

          <p>
            <Mail size={17} />
            support@shopsphere.com
          </p>

          <p>
            <Phone size={17} />
            +91 98765 43210
          </p>

          <p>
            <MapPin size={17} />
            India
          </p>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © 2026 ShopSphere. All Rights Reserved.
        </p>

        <p>
          Designed with care for smart shoppers.
        </p>

      </div>

    </footer>
  );
};

export default Footer;
