
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Star,
  SlidersHorizontal
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import './Products.css';

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://https://shopsphere-final-2.onrender.com/api';

const categories = [
  'All',
  'Electronics',
  'Fashion',
  'Footwear',
  'Accessories',
  'Beauty'
];

const Products = () => {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();

  const [productList, setProductList] = useState([]);
  const [category, setCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [search, setSearch] = useState(
    searchParams.get('search') || ''
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Read search and category from URL
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Failed to load products');
        }

        setProductList(data.products || []);
      } catch (err) {
        setError(err.message || 'Unable to connect to server');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = productList.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category;

    const matchesSearch =
      product.name?.toLowerCase().includes(search.trim().toLowerCase()) ||
      product.category?.toLowerCase().includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Add product to cart
  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      id: product._id,
      image: product.imageUrl || product.image
    });

    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Our Products</h1>
          <p>Discover amazing products at the best prices.</p>
        </div>
      </div>

      <div className="products-toolbar">

        <div className="products-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="filter-title">
          <SlidersHorizontal size={20} />
          <span>Filter Products</span>
        </div>

      </div>

      <div className="products-layout">

        <aside className="category-sidebar">
          <h3>Categories</h3>

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'active-category' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </aside>

        <section className="products-content">

          <div className="products-title">
            <div>
              <h2>
                {category === 'All' ? 'All Products' : `${category} Products`}
              </h2>
              {search && <p>Search results for "{search}"</p>}
            </div>

            <p>{filteredProducts.length} products found</p>
          </div>

          {loading ? (
            <p>Loading products...</p>
          ) : error ? (
            <div className="no-products">
              <h3>Unable to load products</h3>
              <p>{error}</p>
            </div>
          ) : (
            <div className="products-grid">

              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (

                  <div className="product-box" key={product._id}>

                    <div className="product-box-image">

                      <img
                        src={product.imageUrl || product.image}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />

                      <span>NEW</span>
                    </div>

                    <div className="product-box-info">

                      <p className="product-category">
                        {product.category}
                      </p>

                      <h3>{product.name}</h3>

                      <div className="rating">
                        <Star
                          size={16}
                          fill="#fca311"
                          color="#fca311"
                        />
                        <span>{product.rating || 'New'}</span>
                      </div>

                      <div className="product-box-bottom">

                        <strong>₹{product.price}</strong>

                        <button
                          aria-label="Add to cart"
                          disabled={product.stock <= 0}
                          onClick={() => handleAddToCart(product)}
                        >
                          <ShoppingCart size={19} />
                        </button>

                      </div>

                    </div>

                  </div>

                ))
              ) : (
                <div className="no-products">
                  <h3>No products found!</h3>
                  <p>Try searching for another product.</p>
                </div>
              )}

            </div>
          )}

        </section>

      </div>

    </div>
  );
};

export default Products;
