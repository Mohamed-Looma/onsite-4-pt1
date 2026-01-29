import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{ 
        height: '100vh',       // full screen height
        padding: '20px'
      }}
    >
      <h1 style={{ fontSize: '4rem', fontWeight: '700', marginBottom: '20px' }}>
        Welcome to Our Store
      </h1>
      <p style={{ fontSize: '1.5rem', marginBottom: '40px' }}>
        Find the best products at the best prices!
      </p>

      <div>
        <Link to="/productlist" className="btn btn-primary btn-lg me-3" style={{ fontSize: '1.3rem', padding: '10px 30px' }}>
          Shop Now
        </Link>
        <Link to="/contact" className="btn btn-outline-dark btn-lg" style={{ fontSize: '1.3rem', padding: '10px 30px' }}>
          Contact Us
        </Link>
      </div>
    </div>
  );
}

export default Home;
