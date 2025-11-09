import React from "react";

function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <h2>Choose Your Plan</h2>
      <div className="pricing-grid">
        <div className="price-card">
          <h3>Basic</h3>
          <p>$0 / month</p>
          <p>Access free titles and community reviews.</p>
        </div>
        <div className="price-card">
          <h3>Premium</h3>
          <p>$9.99 / month</p>
          <p>Unlimited reading and exclusive book collections.</p>
        </div>
        <div className="price-card">
          <h3>Library Plus</h3>
          <p>$19.99 / month</p>
          <p>Download and keep your favorite eBooks forever.</p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
