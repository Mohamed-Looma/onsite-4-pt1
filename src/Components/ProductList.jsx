import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');

  // Fetch products
  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products/')
      .then(res => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  // Fetch categories
  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  // Filter products
  const filterByCategory = (category) => {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        product => product.category === category
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center text-primary fw-bold">Our Products</h2>

      {/* Category Buttons */}
      <div className="mb-4 d-flex flex-wrap justify-content-center gap-2">
        <button
          className={`btn btn-outline-primary ${activeCategory === 'all' ? 'btn-primary text-white' : ''}`}
          onClick={() => filterByCategory('all')}
        >
          All
        </button>

        {categories.map(category => (
          <button
            key={category}
            className={`btn btn-outline-primary ${
              activeCategory === category ? 'btn-primary text-white' : ''
            }`}
            onClick={() => filterByCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm border-0 rounded-3 hover-scale">
                <img
                  src={product.image}
                  className="card-img-top p-3"
                  alt={product.title}
                  style={{ height: '220px', objectFit: 'contain', borderRadius: '8px' }}
                />
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title fw-semibold">{product.title}</h6>
                  <p className="card-text text-success fw-bold">${product.price}</p>
                  <p className="text-muted small mb-3">{product.category}</p>
                  <a
                    href={`/productlist/${product.id}`}
                    className="btn btn-primary mt-auto"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">No products found</p>
        )}
      </div>

      {/* Custom CSS for hover effect */}
      <style>{`
        .hover-scale:hover {
          transform: scale(1.03);
          transition: transform 0.3s ease;
        }
        .btn-outline-primary:hover {
          color: #fff;
          background-color: #0d6efd;
          border-color: #0d6efd;
        }
      `}</style>
    </div>
  );
}

export default ProductList;
