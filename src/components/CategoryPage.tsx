import React, { useState, useEffect } from "react";
import { Product } from "../types";
import ProductCard from "./ProductCard";
import { Search, Filter, RefreshCw, Grid, Layers, SlidersHorizontal } from "lucide-react";

interface CategoryPageProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onToggleCompare: (product: Product, e: React.MouseEvent) => void;
  compareList: Product[];
  onToggleFavorite: (product: Product, e: React.MouseEvent) => void;
  favoriteList: Product[];
}

export default function CategoryPage({
  products,
  onSelectProduct,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  onToggleCompare,
  compareList,
  onToggleFavorite,
  favoriteList
}: CategoryPageProps) {
  const [sortBy, setSortBy] = useState<string>("popular");

  // Re-sync filtering categories
  const categoriesList = [
    "All",
    "Electronics",
    "Gadgets",
    "Kitchen Products",
    "Home Essentials",
    "Beauty Products",
    "Mobile Accessories",
    "Fashion"
  ];

  // Dynamic filtering structure
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Apply sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.numericPrice - b.numericPrice;
      case "price-desc":
        return b.numericPrice - a.numericPrice;
      case "rating":
        return b.rating - a.rating;
      case "reviews":
        return b.reviewCount - a.reviewCount;
      case "newest":
        return new Date(b.dateAdded || "").getTime() - new Date(a.dateAdded || "").getTime();
      default: // default popular/featured priority
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  return (
    <div className="bg-zinc-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Dynamic header and breadcrumb context */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-100 shadow-sm space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase bg-red-100 text-red-600 px-2.5 py-1 rounded-lg">
              Curated Catalog
            </span>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {selectedCategory === "All" ? "All Curated Products" : `${selectedCategory}`}
            </h1>
            <p className="text-zinc-500 text-xs max-w-2xl leading-normal">
              Compare prices across target marketplaces. Each product includes expert pros/cons, dynamic customer reviews, and immediate buying links.
            </p>
          </div>

          {/* Search integration inside page with dynamic tags */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:max-w-md">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search tools, model numbers, devices..."
                className="w-full bg-zinc-50 hover:bg-zinc-100 focus:bg-white border border-zinc-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl px-4 py-2.5 pl-10 text-xs text-zinc-800 transition-all outline-none"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
            </div>

            {/* Sorter selectors */}
            <div className="flex items-center gap-2.5 w-full md:w-auto">
              <span className="text-[11px] text-zinc-500 font-bold uppercase tracking-wider font-mono flex items-center gap-1 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
                Sort By:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-zinc-50 border border-zinc-200 hover:border-zinc-300 text-xs px-3 py-2 rounded-xl text-slate-800 outline-none w-full md:w-44 transition-all focus:border-red-500"
              >
                <option value="popular">Popularity / Highlight</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Average Rating (Stars)</option>
                <option value="reviews">Total Reviews Count</option>
                <option value="newest">Newly Listed Deals</option>
              </select>
            </div>
          </div>

          {/* Filter Categories tags panel */}
          <div className="border-t border-zinc-100 pt-5 flex flex-wrap gap-2">
            {categoriesList.map((tag) => (
              <button
                key={tag}
                onClick={() => onSelectCategory(tag)}
                className={`text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer font-semibold ${
                  selectedCategory === tag
                    ? "bg-red-500 text-white shadow-sm"
                    : "bg-zinc-100 hover:bg-zinc-200 text-slate-800"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Search Counter and clear tools */}
        <div className="flex items-center justify-between text-xs text-zinc-500 font-mono px-2">
          <span>Found {sortedProducts.length} deals in active criteria</span>
          {(searchTerm || selectedCategory !== "All") && (
            <button
              onClick={() => {
                onSearchChange("");
                onSelectCategory("All");
              }}
              className="text-red-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Reset filters
            </button>
          )}
        </div>

        {/* Catalog Main Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onSelect={onSelectProduct}
                onToggleCompare={onToggleCompare}
                isComparing={compareList.some(item => item.id === p.id)}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favoriteList.some(item => item.id === p.id)}
              />
            ))}
          </div>
        ) : (
          /* Empty fallback */
          <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center font-bold mx-auto">
              ?
            </div>
            <div className="space-y-1">
              <h2 className="font-extrabold text-slate-900 text-base">No Matching Products Found</h2>
              <p className="text-zinc-500 text-xs">
                We couldn't locate any product recommendations aligning with "{searchTerm || selectedCategory}".
              </p>
            </div>
            <button
              onClick={() => {
                onSearchChange("");
                onSelectCategory("All");
              }}
              className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all inline-block"
            >
              Reset Search & See All
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
