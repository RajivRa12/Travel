"use client";

import { useState } from "react";

interface GenericFiltersProps {
  onFilterChange: (filters: any) => void;
  filterOptions?: {
    showPrice?: boolean;
    showRating?: boolean;
    showCategory?: boolean;
    showLocation?: boolean;
    categories?: string[];
  };
}

export default function GenericFilters({ onFilterChange, filterOptions = {} }: GenericFiltersProps) {
  const {
    showPrice = true,
    showRating = true,
    showCategory = true,
    showLocation = true,
    categories = [],
  } = filterOptions;

  const [filters, setFilters] = useState({
    search: "",
    priceRange: [0, 50000],
    rating: "",
    category: "",
    location: "",
  });

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: "",
      priceRange: [0, 50000],
      rating: "",
      category: "",
      location: "",
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const activeFilterCount = [
    filters.search,
    filters.rating,
    filters.category,
    filters.location,
    filters.priceRange[1] < 50000,
  ].filter(Boolean).length;

  return (
    <div className="bg-white border-b-2 border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {showLocation && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="Search location..."
                className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filters.location}
                onChange={(e) => handleFilterChange("location", e.target.value)}
              />
            </div>
          )}

          {showPrice && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
              <select
                className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filters.priceRange[1] === 50000 ? "" : filters.priceRange[1]}
                onChange={(e) => handleFilterChange("priceRange", e.target.value ? [0, parseInt(e.target.value)] : [0, 50000])}
              >
                <option value="">All Prices</option>
                <option value="1000">Under ₹1,000</option>
                <option value="5000">₹1,000 - ₹5,000</option>
                <option value="10000">₹5,000 - ₹10,000</option>
                <option value="20000">₹10,000 - ₹20,000</option>
                <option value="50000">Above ₹20,000</option>
              </select>
            </div>
          )}

          {showRating && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
              <select
                className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filters.rating}
                onChange={(e) => handleFilterChange("rating", e.target.value)}
              >
                <option value="">All Ratings</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="3.5">3.5+ Stars</option>
                <option value="3.0">3.0+ Stars</option>
              </select>
            </div>
          )}

          {showCategory && categories.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filters.category}
                onChange={(e) => handleFilterChange("category", e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          )}
        </div>
        {activeFilterCount > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-gray-600">
              {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""} active
            </span>
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 font-semibold hover:text-blue-700"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

