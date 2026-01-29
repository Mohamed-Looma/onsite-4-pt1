import React from "react";

function Contact() {
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="text-center mb-4">Contact Us</h2>
              <p className="text-center text-muted mb-4">
                Have questions about our clothes or your order? We’d love to hear from you!
              </p>

              <form>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message here"
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-dark">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="text-center mt-4">
            <p className="mb-1"><strong>Product Store – Clothing</strong></p>
            <p className="mb-1">📍 Fashion Street, City</p>
            <p className="mb-1">📧 support@clothingstore.com</p>
            <p>📞 +1 234 567 890</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
