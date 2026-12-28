"use client";

import { useState } from "react";
import ProductCard from "@/components/shop/ProductCard";
import products from "@/data/products";
import ProductToolbar from "@/components/shop/ProductToolbar";

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Footwear",
  "Accessories",
  "Beauty",
];

export default function ShopContent() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("featured");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const sortedProducts = [...filteredProducts];

  if (sortOption === "price-low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
      {/* Sidebar */}
      <aside className=" rounded-lg border border-gray-200 p-5">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Categories</h2>

        <ul className="space-y-3 text-sm text-gray-600">
          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`w-full rounded-md px-2 py-1 text-left transition-colors ${selectedCategory === category ? "bg-gray-900 text-white" : "hover:bg-gray-100"}`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Product Area */}
      <section className="rounded-lg border border-gray-200 p-5 md:col-span-3">
        <h2 className="text-lg font-semibold text-gray-900">
          {selectedCategory === "All" ? "All Products" : selectedCategory}
        </h2>

        {/* Product Toolbar */}
        <ProductToolbar
          productCount={filteredProducts.length}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProducts.length > 0 ? (
            sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="text-gray-500">No products found in this category.</p>
          )}
        </div>
      </section>
    </div>
  );
}
