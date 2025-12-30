"use client";

interface FilterSidebarProps {
  selectedBudget: string;
  setSelectedBudget: (value: string) => void;
  selectedRegion: string;
  setSelectedRegion: (value: string) => void;
  selectedActivity: string;
  setSelectedActivity: (value: string) => void;
  onResetFilters: () => void;
}

export default function FilterSidebar({
  selectedBudget,
  setSelectedBudget,
  selectedRegion,
  setSelectedRegion,
  selectedActivity,
  setSelectedActivity,
  onResetFilters,
}: FilterSidebarProps) {
  const budgetOptions = [
    { value: "all", label: "All Budgets" },
    { value: "budget", label: "Budget" },
    { value: "mid-range", label: "Mid-Range" },
    { value: "luxury", label: "Luxury" },
  ];

  const regionOptions = [
    { value: "all", label: "All Regions" },
    { value: "asia", label: "Asia" },
    { value: "europe", label: "Europe" },
    { value: "america", label: "America" },
    { value: "africa", label: "Africa" },
    { value: "oceania", label: "Oceania" },
    { value: "middle-east", label: "Middle East" },
  ];

  const activityOptions = [
    { value: "all", label: "All Activities" },
    { value: "sightseeing", label: "Sightseeing" },
    { value: "cultural", label: "Cultural" },
    { value: "beach", label: "Beach" },
    { value: "wildlife", label: "Wildlife" },
    { value: "adventure", label: "Adventure" },
    { value: "hiking", label: "Hiking" },
    { value: "food-tours", label: "Food Tours" },
    { value: "shopping", label: "Shopping" },
    { value: "relaxation", label: "Relaxation" },
    { value: "nature", label: "Nature" },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 w-full">
      <h2 className="mb-6 text-xl font-bold text-blue-600">Filters</h2>
      <div className="flex flex-col gap-8 mb-8">
        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">Budget</h3>
          <div className="flex flex-col gap-3">
            {budgetOptions.map((option, index) => (
              <label
                className="flex gap-3 items-center text-sm cursor-pointer text-gray-700 group hover:text-blue-600 transition-colors"
                key={index}
              >
                <input
                  type="radio"
                  name="budget"
                  className="w-4 h-4 cursor-pointer text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                  value={option.value}
                  checked={selectedBudget === option.value}
                  onChange={(event) => setSelectedBudget(event.target.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">Region</h3>
          <div className="flex flex-col gap-3">
            {regionOptions.map((option, index) => (
              <label
                className="flex gap-3 items-center text-sm cursor-pointer text-gray-700 group hover:text-blue-600 transition-colors"
                key={index}
              >
                <input
                  type="radio"
                  name="region"
                  className="w-4 h-4 cursor-pointer text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                  value={option.value}
                  checked={selectedRegion === option.value}
                  onChange={(event) => setSelectedRegion(event.target.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            Activity Type
          </h3>
          <div className="flex flex-col gap-3">
            {activityOptions.map((option, index) => (
              <label
                className="flex gap-3 items-center text-sm cursor-pointer text-gray-700 group hover:text-blue-600 transition-colors"
                key={index}
              >
                <input
                  type="radio"
                  name="activity"
                  className="w-4 h-4 cursor-pointer text-blue-600 border-gray-300 focus:ring-blue-500 focus:ring-2 accent-blue-600"
                  value={option.value}
                  checked={selectedActivity === option.value}
                  onChange={(event) => setSelectedActivity(event.target.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8">
        <button
          className="w-full py-2.5 px-4 bg-white hover:bg-blue-50 text-blue-600 font-semibold rounded-lg transition-colors border-2 border-blue-600"
          onClick={onResetFilters}
        >
          Reset All Filters
        </button>
      </div>
    </div>
  );
}
