import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading product...</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0">
        <div className="row g-0">
          {/* Image Section */}
          <div className="col-md-5 d-flex align-items-center justify-content-center p-4 bg-light">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: '350px', objectFit: 'contain' }}
            />
          </div>

          {/* Content Section */}
          <div className="col-md-7">
            <div className="card-body">
              <h3 className="card-title mb-3">{product.title}</h3>

              <h4 className="text-success mb-3">
                ${product.price}
              </h4>

              <span className="badge bg-secondary mb-3">
                {product.category}
              </span>

              <p className="card-text mt-3">
                {product.description}
              </p>

              <div className="d-flex gap-3 mt-4">
                <Link to="/productlist" className="btn btn-outline-secondary">
                  ← Back to Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
