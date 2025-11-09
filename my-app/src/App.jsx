import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import BooksGrid from "./components/BooksGrid";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import "./index.css";


function App() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <BooksGrid />
      <Pricing />
      <Footer />
    </>
  );
}

export default App;
