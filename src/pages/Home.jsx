import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../lib/slices/productSlice";

import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import WhatWeSell from "../components/WhatWeSell";

function Home() {
  const dispatch = useDispatch();
  const {
    items: products,
    loading,
    searchQuery,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Banner />
      <div className="container mx-auto px-4 py-12">
        <CategoryFilter />
        {searchQuery && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              Search results for "{searchQuery}" ({filteredProducts.length}{" "}
              products)
            </h2>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No products found matching your search.
            </p>
          </div>
        )}
      </div>
      <WhatWeSell />
    </div>
  );
}

export default Home;
