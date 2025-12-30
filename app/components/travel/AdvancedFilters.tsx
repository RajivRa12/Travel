"use client";

import { useState } from "react";

interface FilterState {
  priceRange: [number, number];
  rating: number | null;
  categories: string[];
  locations: string[];
  checkIn: string;
  checkOut: string;
}

interface AdvancedFiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export default function AdvancedFilters({ onFilterChange }: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 50000],
    rating: null,
    categories: [],
    locations: [],
    checkIn: "",
    checkOut: "",
  });

  const categories = ["Hotels", "Activities", "Places", "Food", "Rentals", "Packages", "Events"];
  const locations = ["Goa", "Kerala", "Rajasthan", "Himachal Pradesh", "Bangkok", "Paris", "Tokyo"];

  const handlePriceChange = (min: number, max: number) => {
    const newFilters = { ...filters, priceRange: [min, max] as [number, number] };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRatingChange = (rating: number | null) => {
    const newFilters = { ...filters, rating };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleLocation = (location: string) => {
    const newLocations = filters.locations.includes(location)
      ? filters.locations.filter((l) => l !== location)
      : [...filters.locations, location];
    const newFilters = { ...filters, locations: newLocations };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateChange = (field: "checkIn" | "checkOut", value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters: FilterState = {
      priceRange: [0, 50000],
      rating: null,
      categories: [],
      locations: [],
      checkIn: "",
      checkOut: "",
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const activeFilterCount = [
    filters.rating,
    filters.categories.length,
    filters.locations.length,
    filters.checkIn,
    filters.checkOut,
  ].filter(Boolean).length;

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
            {activeFilterCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold bg-blue-600 text-white rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 font-medium hover:text-blue-700"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Filters Panel */}
        {isOpen && (
          <div className="pb-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Price Range
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="50000"
                    step="1000"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceChange(filters.priceRange[0], parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>₹{filters.priceRange[0].toLocaleString()}</span>
                    <span>₹{filters.priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Minimum Rating
                </label>
                <div className="flex gap-2">
                  {[4, 4.5, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleRatingChange(filters.rating === rating ? null : rating)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        filters.rating === rating
                          ? "border-blue-600 bg-blue-50 text-blue-600"
                          : "border-gray-300 text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      <span className="text-yellow-400">★</span> {rating}+
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Availability */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Check-in Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={filters.checkIn}
                  onChange={(e) => handleDateChange("checkIn", e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Check-out Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={filters.checkOut}
                  onChange={(e) => handleDateChange("checkOut", e.target.value)}
                />
              </div>
            </div>

            {/* Category Tags */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Categories
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => toggleCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filters.categories.includes(category)
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Location Multi-select */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Locations
              </label>
              <div className="flex flex-wrap gap-2">
                {locations.map((location) => (
                  <button
                    key={location}
                    onClick={() => toggleLocation(location)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filters.locations.includes(location)
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {location}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

