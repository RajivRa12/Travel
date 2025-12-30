"use client";

interface GenericSidebarFiltersProps {
  filters: any;
  onFilterChange: (key: string, value: any) => void;
  onResetFilters: () => void;
  filterOptions?: {
    showBudget?: boolean;
    showRegion?: boolean;
    showType?: boolean;
    types?: string[];
  };
}

export default function GenericSidebarFilters({ 
  filters, 
  onFilterChange, 
  onResetFilters,
  filterOptions = {}
}: GenericSidebarFiltersProps) {
  const {
    showBudget = true,
    showRegion = true,
    showType = true,
    types = [],
  } = filterOptions;

  const budgetOptions = [
    { label: "All Budgets", value: "" },
    { label: "Budget", value: "budget" },
    { label: "Mid-Range", value: "mid" },
    { label: "Luxury", value: "luxury" },
  ];

  const regions = [
    "All Regions",
    "Asia",
    "Europe",
    "America",
    "Africa",
    "Oceania",
    "Middle East",
  ];

  const handleBudgetChange = (value: string) => {
    onFilterChange("budget", value === "All Budgets" ? "" : value);
  };

  const handleRegionChange = (region: string) => {
    onFilterChange("region", region === "All Regions" ? "" : region);
  };

  const handleTypeChange = (type: string) => {
    onFilterChange("type", type === "All Types" ? "" : type);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-blue-600 mb-6">Filters</h3>

      {/* Budget Filter */}
      {showBudget && (
        <div className="mb-8">
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Budget</h4>
          <div className="space-y-3">
            {budgetOptions.map((option) => (
              <label key={option.value || "all"} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="budget"
                  value={option.value}
                  checked={filters.budget === option.value || (!filters.budget && option.value === "")}
                  onChange={() => handleBudgetChange(option.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                />
                <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Region Filter */}
      {showRegion && (
        <div className="mb-8">
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Region</h4>
          <div className="space-y-3">
            {regions.map((region) => {
              const isSelected = region === "All Regions" 
                ? !filters.region
                : filters.region === region;
              
              return (
                <label key={region} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="region"
                    checked={isSelected}
                    onChange={() => handleRegionChange(region)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                    {region}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Type Filter */}
      {showType && types.length > 0 && (
        <div className="mb-8">
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Type</h4>
          <div className="space-y-3">
            {["All Types", ...types].map((type) => {
              const isSelected = type === "All Types"
                ? !filters.type
                : filters.type === type;
              
              return (
                <label key={type} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="type"
                    checked={isSelected}
                    onChange={() => handleTypeChange(type)}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                    {type}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Reset Button */}
      <button
        onClick={onResetFilters}
        className="w-full py-2.5 px-4 bg-white hover:bg-blue-50 text-blue-600 font-semibold rounded-lg transition-colors border-2 border-blue-600"
      >
        Reset All Filters
      </button>
    </div>
  );
}

