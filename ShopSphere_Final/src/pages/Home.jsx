
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  ShoppingBag,
  Tag,
  Clock,
  Gift,
  Sparkles
} from 'lucide-react';

import './Home.css';

const categories = [
  { name: 'Electronics', emoji: '💻', description: 'Smart gadgets & devices' },
  { name: 'Fashion', emoji: '👗', description: 'Style for every day' },
  { name: 'Footwear', emoji: '👟', description: 'Step out in style' },
  { name: 'Accessories', emoji: '⌚', description: 'Complete your look' },
  { name: 'Beauty', emoji: '💄', description: 'Beauty essentials' }
];

const OFFER_END_DATE = new Date(2026, 11, 31, 23, 59, 59);

const Home = () => {
  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [offerExpired, setOfferExpired] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const difference = OFFER_END_DATE.getTime() - Date.now();

      if (difference <= 0) {
        setOfferExpired(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setOfferExpired(false);

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={16} /> WELCOME TO SHOPSPHERE
          </span>

          <h1>
            Everything You Love,
            <span> All in One Place.</span>
          </h1>

          <p>
            Discover electronics, fashion, footwear, beauty and more.
            Your favourite shopping destination is here!
          </p>

          <button
            className="shop-btn"
            onClick={() => navigate('/products')}
          >
            Explore Products <ArrowRight size={19} />
          </button>

          <div className="hero-delivery">
            <Truck size={20} />
            <span>Free delivery on every order!</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="ShopSphere shopping collection"
          />

          <div className="hero-image-label">
            <ShoppingBag size={21} />
            <span>Your everyday shopping destination</span>
          </div>
        </div>
      </section>

      {/* Super Deals */}
      <section className="deals-section">
        <div className="deal-content">
          <span className="deal-tag">
            <Tag size={16} /> EXCLUSIVE SHOPSPHERE OFFER
          </span>

          <h2>
            SUPER DEALS
            <span>10% OFF</span>
          </h2>

          <p>
            Shop for ₹3,000 or more and enjoy an extra 10% discount
            on your order!
          </p>

          <div className="deal-features">
            <div>
              <Gift size={21} />
              <span>10% OFF on ₹3,000+</span>
            </div>

            <div>
              <Truck size={21} />
              <span>FREE Delivery on Every Order</span>
            </div>
          </div>

          <button
            className="deal-shop-btn"
            onClick={() => navigate('/products')}
            disabled={offerExpired}
          >
            {offerExpired ? 'Offer Ended' : 'Grab This Deal'}
            {!offerExpired && <ArrowRight size={18} />}
          </button>
        </div>

        <div className="deal-countdown">
          <div className="countdown-icon">
            <Clock size={35} />
          </div>

          <h3>{offerExpired ? 'Offer Has Ended' : 'Deal Ends In'}</h3>

          <p>December 31, 2026</p>

          <div className="countdown-timer">
            <div>
              <strong>{String(timeLeft.days).padStart(2, '0')}</strong>
              <span>Days</span>
            </div>

            <div>
              <strong>{String(timeLeft.hours).padStart(2, '0')}</strong>
              <span>Hours</span>
            </div>

            <div>
              <strong>{String(timeLeft.minutes).padStart(2, '0')}</strong>
              <span>Minutes</span>
            </div>

            <div>
              <strong>{String(timeLeft.seconds).padStart(2, '0')}</strong>
              <span>Seconds</span>
            </div>
          </div>

          <small>
            {offerExpired
              ? 'Thank you for shopping with ShopSphere.'
              : 'Hurry up! Enjoy the offer before it ends.'}
          </small>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div className="benefit-item">
          <Truck size={31} />
          <div>
            <h3>Free Delivery</h3>
            <p>On every order</p>
          </div>
        </div>

        <div className="benefit-item">
          <ShieldCheck size={31} />
          <div>
            <h3>Secure Shopping</h3>
            <p>Safe order experience</p>
          </div>
        </div>

        <div className="benefit-item">
          <ShoppingBag size={31} />
          <div>
            <h3>Quality Products</h3>
            <p>Explore our collections</p>
          </div>
        </div>

        <div className="benefit-item">
          <Headphones size={31} />
          <div>
            <h3>Customer Support</h3>
            <p>We're here to help</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="section-heading">
          <p>EXPLORE OUR COLLECTIONS</p>
          <h2>Shop By Category</h2>
          <span>Find everything you need in one place.</span>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              className="category-card"
              key={category.name}
              onClick={() =>
                navigate(
                  `/products?category=${encodeURIComponent(category.name)}`
                )
              }
            >
              <span className="category-emoji">{category.emoji}</span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <small>Explore Now <ArrowRight size={14} /></small>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="home-bottom-banner">
        <div>
          <span>YOUR SHOPPING JOURNEY STARTS HERE</span>
          <h2>Find Something You Love.</h2>
          <p>Great products. Great offers. Free delivery.</p>
        </div>

        <button onClick={() => navigate('/products')}>
          Start Shopping <ArrowRight size={18} />
        </button>
      </section>

    </div>
  );
};

export default Home;
