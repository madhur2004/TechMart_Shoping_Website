"use client";

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  setSearchQuery,
  setSelectedCategory,
  setSortOrder,
  toggleHotDeal,
  fetchCategories,
} from "../lib/slices/productSlice";
import { logout } from "../lib/slices/authSlice";

import {
  ShoppingCart,
  Heart,
  Search,
  User,
  Bell,
  Menu,
  X,
  LogOut,
} from "lucide-react";

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const searchQuery = useSelector((state) => state.products.searchQuery);
  const categories = useSelector((state) => state.products.categories);
  const hotDealActive = useSelector((state) => state.products.hotDealActive);
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 w-full overflow-x-hidden">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 shrink-0">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TM</span>
            </div>
            <span className="text-xl font-bold text-gray-800">TechMart</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4">
            <Link to="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>

            <select
              onChange={(e) => {
                dispatch(setSelectedCategory(e.target.value));
                // console.log("Selected category:", e.target.value);
                navigate("/");
              }}
              className="text-sm border border-gray-300 rounded px-2 py-1"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>

            <select
              onChange={(e) => {
                dispatch(setSortOrder(e.target.value));
                navigate("/");
              }}
              className="text-sm border border-gray-300 rounded px-2 py-1"
            >
              <option value="">Sort</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            <button
              onClick={() => {
                dispatch(toggleHotDeal());
                navigate("/");
              }}
              className={`text-sm px-3 py-1 rounded ${
                hotDealActive
                  ? "bg-yellow-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {hotDealActive ? "Hot Deals On" : "Hot Deals"}
            </button>
          </nav>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xs justify-center mx-4">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="w-full">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600"
              >
                <Search className="w-5 h-5" />
                <span>Search</span>
              </button>
            )}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-gray-600 hover:text-blue-600">
              <Bell className="w-5 h-5" />
            </button>

            <Link
              to="/wishlist"
              className="relative text-gray-600 hover:text-blue-600"
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative text-gray-600 hover:text-blue-600"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 flex items-center gap-1"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-600"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md px-4 py-4  space-y-4">
            <div className="flex justify-between w-full">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)}>
                Wishlist ({wishlistItems.length})
              </Link>
              <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)}>
                Cart ({cartItems.length})
              </Link>
            </div>

            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </form>
            <div className="flex justify-between w-full">
              <select
                onChange={(e) => {
                  const value = e.target.value === "all" ? "" : e.target.value;
                  dispatch(setSelectedCategory(value));
                  navigate("/");
                  setIsMobileMenuOpen(false);
                }}
                className="w-30 px-2 py-2 border rounded-md text-sm"
              >
                <option className="hidden" value="" disabled selected>
                  All Categories
                </option>
                <option value="all">All Products</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>

              <select
                onChange={(e) => {
                  const value = e.target.value === "sort" ? "" : e.target.value;
                  dispatch(setSortOrder(value));
                  navigate("/");
                  setIsMobileMenuOpen(false);
                }}
                className="w-20 px-2 py-2 border rounded-md text-sm"
              >
                <option className="hidden" value="" disabled selected>
                  Sort
                </option>
                <option value="sort">Sort</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>

              <button
                onClick={() => {
                  dispatch(toggleHotDeal());
                  setIsMobileMenuOpen(false);
                }}
                className={`w-25 text-sm px-3 py-2 rounded-md ${
                  hotDealActive
                    ? "bg-yellow-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {hotDealActive ? "Hot Deals On" : "Hot Deals"}
              </button>

              {isAuthenticated ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-20 bg-red-500 text-white py-2 rounded-md"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full block text-center bg-blue-600 text-white py-2 rounded-md"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
