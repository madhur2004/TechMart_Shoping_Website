// src/app.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/home";
import Wishlist from "./app/wishlist/wishlist";
import Cart from "./app/cart/cart";
import Login from "./app/login/login";
import Product from "./app/product/[id]/product";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/productcart" element={<ProductCard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
