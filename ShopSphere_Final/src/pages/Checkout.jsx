
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
  ShoppingBag,
  Truck,
  Tag,
  ShieldCheck
} from 'lucide-react';
import './Checkout.css';

const MINIMUM_ORDER_AMOUNT = 3000;
const DISCOUNT_PERCENTAGE = 10;

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://https://shopsphere-final-2.onrender.com/api';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const [loading, setLoading] = useState(false);

  const subtotal = Number(totalPrice) || 0;

  const discount =
    subtotal >= MINIMUM_ORDER_AMOUNT
      ? Number(
          ((subtotal * DISCOUNT_PERCENTAGE) / 100).toFixed(2)
        )
      : 0;

  const shippingCharge = 0;

  const finalAmount = Number(
    (subtotal - discount + shippingCharge).toFixed(2)
  );

  const remainingAmount = Math.max(
    0,
    MINIMUM_ORDER_AMOUNT - subtotal
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login before placing an order.');
      navigate('/login');
      return;
    }

    if (!/^\d{10}$/.test(customer.phone.trim())) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    if (!/^\d{6}$/.test(customer.pincode.trim())) {
      alert('Please enter a valid 6-digit PIN code.');
      return;
    }

    const productItems = cartItems.map((item) => ({
      product: item._id || item.id,
      quantity: Number(item.quantity)
    }));

    if (
      productItems.some(
        (item) => !item.product || !Number.isInteger(item.quantity) || item.quantity < 1
      )
    ) {
      alert('Product information is invalid. Please refresh your cart.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          products: productItems,
          shippingAddress: `${customer.name}, ${customer.phone}, ${customer.address}, ${customer.city}, Tamil Nadu - ${customer.pincode}`,
          paymentMethod: 'Cash on Delivery'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || 'Unable to place order.');
        return;
      }

      const savedOrder = data.order;

      if (!savedOrder || typeof savedOrder.totalAmount !== 'number') {
        alert('Order was created, but the confirmation details are incomplete. Please check My Orders.');
        navigate('/my-orders');
        return;
      }

      const savedDiscount = Number(savedOrder.discount) || 0;

      alert(
        `Order placed successfully!\n\nSubtotal: ₹${Number(savedOrder.subtotal).toFixed(2)}\nDiscount: ₹${savedDiscount.toFixed(2)}\nDelivery: FREE\nFinal Amount: ₹${Number(savedOrder.totalAmount).toFixed(2)}`
      );

      clearCart();
      navigate('/my-orders');

    } catch (error) {
      console.error('Order error:', error);
      alert('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <ShoppingBag size={55} />
        <h2>Your cart is empty!</h2>
        <p>Please add products before checkout.</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p className="checkout-description">
          Complete your details to place your order.
        </p>
      </div>

      <div className="checkout-layout">

        <form className="checkout-form" onSubmit={handleOrder}>
          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            placeholder="10-digit phone number"
            maxLength={10}
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            placeholder="Enter your full address"
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            value={customer.city}
            onChange={handleChange}
            placeholder="Enter your city"
            required
          />

          <label>PIN Code</label>
          <input
            type="text"
            name="pincode"
            value={customer.pincode}
            onChange={handleChange}
            placeholder="6-digit PIN code"
            maxLength={6}
            required
          />

          <div className="checkout-payment-info">
            <ShieldCheck size={20} />
            <div>
              <strong>Cash on Delivery</strong>
              <p>Pay when your order arrives.</p>
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading
              ? 'Placing Order...'
              : `Place Order - ₹${finalAmount.toFixed(2)}`}
          </button>
        </form>

        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div
              className="checkout-item"
              key={item._id || item.id}
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>
                ₹{(Number(item.price) * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

          <hr />

          <div className="checkout-total">
            <span>Subtotal</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>

          <div className="checkout-offer">
            <Tag size={22} />

            <div>
              <strong>ShopSphere Special Offer</strong>

              <p>
                {discount > 0
                  ? 'Congratulations! 10% discount applied.'
                  : `Shop for ₹${remainingAmount.toFixed(2)} more to unlock 10% OFF.`}
              </p>
            </div>
          </div>

          <div className="checkout-total">
            <span>Discount (10%)</span>
            <strong className="discount-amount">
              - ₹{discount.toFixed(2)}
            </strong>
          </div>

          <div className="checkout-total">
            <span className="delivery-label">
              <Truck size={18} />
              Delivery
            </span>

            <strong className="free-delivery">FREE</strong>
          </div>

          <hr />

          <div className="checkout-total final-checkout-total">
            <span>Final Amount</span>
            <strong>₹{finalAmount.toFixed(2)}</strong>
          </div>

          <div className="checkout-security">
            <ShieldCheck size={17} />
            Secure checkout experience
          </div>

        </div>

      </div>
    </div>
  );
};

export default Checkout;
