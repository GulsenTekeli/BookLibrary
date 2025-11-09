import React from "react";

function Features() {
  return (
    <section id="features" className="features">
      <h2>Why Choose Our Library?</h2>
      <div className="feature-list">
        <div className="feature-card">
          <h3> Wide Selection</h3>
          <p>Browse hundreds of books from different genres and authors.</p>
        </div>
        <div className="feature-card">
          <h3> Read Anywhere</h3>
          <p>Access your favorite books from any device, anytime.</p>
        </div>
        <div className="feature-card">
          <h3> Community</h3>
          <p>Join a global community of passionate readers and writers.</p>
        </div>
        <div className="feature-card">
          <h3> Easy Search</h3>
          <p>Find exactly what you’re looking for with powerful search tools.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
