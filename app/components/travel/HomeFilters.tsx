"use client";

interface HomeFiltersProps {
  filters: {
    priceRange: number;
    days: string;
    category: string;
  };
  onFilterChange: (key: string, value: any) => void;
}

export default function HomeFilters({ filters, onFilterChange }: HomeFiltersProps) {
  const categories = ["Adventure", "Cultural", "Beach", "Wildlife", "Pilgrimage", "Honeymoon", "Family"];

  return (
    <div className="bg-white border-b-2 border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
            <select
              className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={filters.priceRange === 200000 ? "" : filters.priceRange}
              onChange={(e) => onFilterChange("priceRange", e.target.value ? parseInt(e.target.value) : 200000)}
            >
              <option value="200000">All Prices</option>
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
              onChange={(e) => onFilterChange("days", e.target.value)}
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
              onChange={(e) => onFilterChange("category", e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

