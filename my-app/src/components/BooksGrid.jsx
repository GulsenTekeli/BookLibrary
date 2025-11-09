import React from "react";

function BooksGrid() {
  return (
    <section id="books" className="books">
      <h2>Popular Books</h2>
      <div className="book-grid">
  <div className="book-card">
    <img src="src/assets/images/donQuixote.jpg" alt="World Classics" />
    <h4>World Classics</h4>
  </div>

  <div className="book-card">
    <img src="src/assets/images/the-da-vinci-code.jpg" alt="Modern Novels and Contemporary Fiction" />
    <h4>Modern Novels and Contemporary Fiction</h4>
  </div>

  <div className="book-card">
    <img src="src/assets/images/hpotter_.jpg" alt="Fantasy Literature and Young Adult" />
    <h4>Fantasy Literature and Young Adult</h4>
  </div>

  <div className="book-card">
    <img src="src/assets/images/agathe_.jpg" alt="Crime Fiction, Thriller, and Mystery" />
    <h4>Crime Fiction, Thriller, and Mystery</h4>
  </div>

  <div className="book-card">
    <img src="src/assets/images/1984_.jpg" alt="Science Fiction and Dystopian" />
    <h4>Science Fiction and Dystopian</h4>
  </div>

  <div className="book-card">
    <img src="src/assets/images/atomic.jpg" alt="Nonfiction and Personal Development" />
    <h4>Nonfiction and Personal Development</h4>
  </div>
</div>
    </section>
  );
}

export default BooksGrid;
