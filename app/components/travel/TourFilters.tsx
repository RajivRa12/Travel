"use client";

import { useState } from "react";

interface TourFiltersProps {
  onFilterChange: (filters: any) => void;
}

export default function TourFilters({ onFilterChange }: TourFiltersProps) {
  const [filters, setFilters] = useState({
    priceRange: [0, 200000],
    days: "",
    category: "",
    budget: "",
    region: "",
    activityType: "",
  });

  const categories = ["Adventure", "Cultural", "Beach", "Wildlife", "Pilgrimage", "Honeymoon", "Family"];
  const regions = ["North India", "South India", "East India", "West India", "Northeast", "International"];
  const activityTypes = ["Trekking", "Beach Activities", "Wildlife Safari", "Cultural Tours", "Adventure Sports", "Religious Tours"];

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      priceRange: [0, 200000],
      days: "",
      category: "",
      budget: "",
      region: "",
      activityType: "",
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const activeFilterCount = [
    filters.days,
    filters.category,
    filters.budget,
    filters.region,
    filters.activityType,
  ].filter(Boolean).length;

  return (
    <div>
      {/* Top Filter Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
            <select
              className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.priceRange[1] === 200000 ? "" : filters.priceRange[1]}
              onChange={(e) => handleFilterChange("priceRange", e.target.value ? [0, parseInt(e.target.value)] : [0, 200000])}
            >
              <option value="">All Prices</option>
              <option value="25000">Under ₹25,000</option>
              <option value="50000">₹25,000 - ₹50,000</option>
              <option value="100000">₹50,000 - ₹1,00,000</option>
              <option value="150000">₹1,00,000 - ₹1,50,000</option>
              <option value="200000">Above ₹1,50,000</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Duration (Days)</label>
            <select
              className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.days}
              onChange={(e) => handleFilterChange("days", e.target.value)}
            >
              <option value="">Any Duration</option>
              <option value="1-3">1-3 Days</option>
              <option value="4-7">4-7 Days</option>
              <option value="8-14">8-14 Days</option>
              <option value="15+">15+ Days</option>
            </select>
          </div>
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

