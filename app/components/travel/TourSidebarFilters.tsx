"use client";

interface TourSidebarFiltersProps {
  filters: any;
  onFilterChange: (key: string, value: any) => void;
  onResetFilters: () => void;
}

export default function TourSidebarFilters({ filters, onFilterChange, onResetFilters }: TourSidebarFiltersProps) {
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

  const activityTypes = [
    "All Activities",
    "Sightseeing",
    "Cultural",
    "Beach",
    "Wildlife",
    "Adventure",
    "Hiking",
    "Food Tours",
    "Shopping",
    "Relaxation",
    "Nature",
  ];

  const handleBudgetChange = (value: string) => {
    onFilterChange("budget", value === "All Budgets" ? "" : value);
  };

  const handleRegionChange = (region: string) => {
    onFilterChange("region", region === "All Regions" ? "" : region);
  };

  const handleActivityChange = (activity: string) => {
    onFilterChange("activityType", activity === "All Activities" ? "" : activity);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <h3 className="text-xl font-bold text-blue-600 mb-6">Filters</h3>

      {/* Budget Filter */}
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

      {/* Region Filter */}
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

      {/* Activity Type Filter */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-gray-900 mb-4">Activity Type</h4>
        <div className="space-y-3">
          {activityTypes.map((activity) => {
            const isSelected = activity === "All Activities"
              ? !filters.activityType
              : filters.activityType === activity;
            
            return (
              <label key={activity} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="activityType"
                  checked={isSelected}
                  onChange={() => handleActivityChange(activity)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                />
                <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">
                  {activity}
                </span>
              </label>
            );
          })}
        </div>
      </div>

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

