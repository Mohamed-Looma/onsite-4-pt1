import React from 'react';

function About() {
  return (
    <div className="container my-5">
      
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">About Our Brand</h1>
        <p className="text-secondary mt-2">
          Redefining everyday fashion with style, comfort, and confidence.
        </p>
      </div>

      {/* Content Section */}
      <div className="row justify-content-center">
        <div className="col-lg-8 p-4 rounded-4 shadow" style={{ backgroundColor: '#f8f9fa' }}>
          
          <p className="fs-5 text-dark">
            At <strong>StyleWear</strong>, we believe fashion should feel as good
            as it looks. Our goal is to create clothing that blends modern trends
            with lasting comfort — pieces you’ll want to wear every day.
          </p>

          <p className="fs-5 text-dark">
            Each collection is thoughtfully designed using quality materials,
            ensuring durability, style, and a perfect fit. Whether you’re dressing
            up or keeping it casual, we’ve got you covered.
          </p>

          <p className="fs-5 text-dark">
            We’re committed to providing affordable fashion without compromising
            on craftsmanship, because great style should be accessible to everyone.
          </p>

          {/* Highlights */}
          <div className="row text-center mt-5">
            <div className="col-md-4 mb-3">
              <div className="p-3 rounded-3" style={{ backgroundColor: '#e3f2fd' }}>
                <h5 className="fw-bold text-primary">Quality First</h5>
                <p className="text-secondary small">
                  Premium fabrics and careful tailoring.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-3 rounded-3" style={{ backgroundColor: '#fff3e0' }}>
                <h5 className="fw-bold text-warning">Modern Design</h5>
                <p className="text-secondary small">
                  Inspired by today’s fashion culture.
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-3 rounded-3" style={{ backgroundColor: '#e8f5e9' }}>
                <h5 className="fw-bold text-success">Affordable Style</h5>
                <p className="text-secondary small">
                  Fashion that fits your budget.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-5">
            <button className="btn btn-primary btn-lg px-4 py-2">
              Shop the Collection
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default About;
