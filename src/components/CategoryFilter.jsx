"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  // fetchProducts,
  // fetchProductsByCategory,
  setSelectedCategory,
} from "../lib/slices/productSlice";

export default function CategoryFilter() {
  const dispatch = useDispatch();
  const { categories, selectedCategory } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCategoryChange = (category) => {
    dispatch(setSelectedCategory(category));
    // if (category === "") {
    //   dispatch(fetchProducts());
    // } else {
    //   dispatch(fetchProductsByCategory(category));
    // }
  };

  return (
    <div className="mb-8 hidden md:block">
      <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleCategoryChange("")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedCategory === ""
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          All Products
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {category.replace(/'/g, "")}
          </button>
        ))}
      </div>
    </div>
  );
}
