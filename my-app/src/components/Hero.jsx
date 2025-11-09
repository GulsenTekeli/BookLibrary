import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h2>Discover Your Next Favorite Book</h2>
        <p>
          Dive into a world of imagination, learning, and inspiration. Explore
          thousands of titles across genres.
        </p>
      </div>
      <div className="hero-image">
        <img
          src="src/assets/images/library.jpg"
          alt="Book cover"
        />
      </div>
    </section>
  );
}

export default Hero;
