import React from "react";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">Book Library</h1>
      <nav className="nav">
        <a href="#features">Features</a>
        <a href="#books">Books</a>
        <a href="#pricing">Pricing</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
