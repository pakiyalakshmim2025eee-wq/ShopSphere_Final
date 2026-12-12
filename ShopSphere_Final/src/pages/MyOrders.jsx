
import React, { useEffect, useState } from 'react';
import {
  Package,
  Truck,
  Tag,
  CalendarDays,
  ShoppingBag
} from 'lucide-react';

import './MyOrders.css';

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://https://shopsphere-final-2.onrender.com/api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Please login to view your orders.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/orders/myorders`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load orders.');
        }

        setOrders(data.orders || []);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <div className="orders-message">Loading your orders...</div>;
  }

  if (error) {
    return <div className="orders-message">{error}</div>;
  }

  return (
    <div className="my-orders-page">
      <div className="orders-title">
        <h1>My Orders</h1>
        <p className="orders-subtitle">
          Track and manage your ShopSphere purchases
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <ShoppingBag size={55} />
          <h2>No orders found</h2>
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const subtotal =
              order.subtotal ??
              order.products?.reduce(
                (sum, item) =>
                  sum + (item.product?.price || 0) * item.quantity,
                0
              );

            const discount = order.discount ?? 0;
            const shippingCharge = order.shippingCharge ?? 0;

            return (
              <div className="order-card" key={order._id}>
                <div className="order-header">
                  <div>
                    <h3>
                      <Package size={20} /> Order Details
                    </h3>
                    <p className="order-id">ID: {order._id}</p>
                  </div>

                  <span
                    className={`order-status ${order.orderStatus?.toLowerCase()}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>

                <div className="order-products">
                  {order.products?.map((item, index) => (
                    <div className="order-product" key={item._id || index}>
                      <div>
                        <h4>
                          {item.product?.name || 'Product unavailable'}
                        </h4>
                        <p>Quantity: {item.quantity}</p>

                        {item.product?.price != null && (
                          <p>Price: ₹{item.product.price}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-information">
                  <p>
                    Payment Method: <strong>{order.paymentMethod}</strong>
                  </p>

                  <p>
                    Payment Status: <strong>{order.paymentStatus}</strong>
                  </p>

                  <p>
                    <CalendarDays size={16} />
                    Order Date:{' '}
                    {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </p>
                </div>

                <div className="order-price-details">
                  <div>
                    <span>Subtotal</span>
                    <strong>₹{subtotal}</strong>
                  </div>

                  <div className="order-discount">
                    <span>
                      <Tag size={15} /> Discount
                    </span>
                    <strong>-₹{discount}</strong>
                  </div>

                  <div>
                    <span>
                      <Truck size={15} /> Delivery
                    </span>
                    <strong>
                      {shippingCharge === 0
                        ? 'FREE'
                        : `₹${shippingCharge}`}
                    </strong>
                  </div>

                  <div className="order-final-total">
                    <span>Final Total</span>
                    <strong>₹{order.totalAmount}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
