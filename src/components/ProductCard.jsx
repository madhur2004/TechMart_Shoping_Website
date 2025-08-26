"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../lib/slices/cartSlice";
import { addToWishlist, removeFromWishlist } from "../lib/slices/wishlistSlice";
import { Heart, ShoppingCart, Star } from "lucide-react";

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isInCart = cartItems.some((item) => item.id === product.id);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isInCart) {
      dispatch(addToCart(product));
    }
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const discountedPrice = product.price * 0.85;
  const originalPrice = product.price;

  return (
    <div
      className="h-full flex flex-col bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            width={300}
            height={300}
            className="w-full h-48 object-contain bg-gray-50 transition-transform duration-300 hover:scale-105"
          />

          <button
            onClick={handleWishlistToggle}
            className={`absolute top-2 right-2 p-2 rounded-full transition-colors ${
              isInWishlist
                ? "bg-red-500 text-white"
                : "bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isInWishlist ? "fill-current" : ""}`}
            />
          </button>

          {isHovered && (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <span className="text-white font-semibold">View Details</span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col h-full">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating.rate)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            ({product.rating.count})
          </span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-green-600">
              ${discountedPrice.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          </div>
          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
            15% OFF
          </span>
        </div>

        <div className="flex-grow" />

        <button
          onClick={handleAddToCart}
          className={`w-full py-2 px-4 mt-3 rounded-lg font-semibold transition-colors ${
            isInCart
              ? "bg-green-600 text-white cursor-default"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
          disabled={isInCart}
        >
          <span className="flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isInCart ? "In Cart" : "Add to Cart"}
          </span>
        </button>
      </div>
    </div>
  );
}
