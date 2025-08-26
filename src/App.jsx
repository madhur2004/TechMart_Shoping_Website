// src/app.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Wishlist from "./app/wishlist/Wishlist";
import Cart from "./app/cart/Cart";
import Login from "./app/login/Login";
import Product from "./app/product/[id]/Product";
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
