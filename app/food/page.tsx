"use client";

import { useState, useMemo } from "react";
import GoaStyleHeader from "../components/travel/GoaStyleHeader";
import MobileBottomNav from "../components/travel/MobileBottomNav";
import BackButton from "../components/travel/BackButton";
import GenericFilters from "../components/travel/GenericFilters";
import GenericSidebarFilters from "../components/travel/GenericSidebarFilters";
import ListingCard from "../components/travel/ListingCard";
import Footer from "../components/travel/Footer";
import { food } from "../data/mockData";

export default function FoodPage() {
  const [filters, setFilters] = useState({
    search: "",
    priceRange: [0, 5000],
    rating: "",
    category: "",
    location: "",
    budget: "",
    region: "",
    type: "",
  });

  const categories = Array.from(new Set(food.map((f) => f.category)));
  const cuisineTypes = ["Indian", "Italian", "Chinese", "Thai", "Continental", "Fast Food"];

  const filteredListings = useMemo(() => {
    return food.filter((listing) => {
      const listingPrice = parseInt(listing.price.replace(/[₹,]/g, "").split("/")[0] || "0");
      const listingRating = parseFloat(listing.rating);

      if (filters.location && !listing.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      if (filters.priceRange[1] < 5000) {
        if (listingPrice < filters.priceRange[0] || listingPrice > filters.priceRange[1]) {
          return false;
        }
      }

      if (filters.rating && listingRating < parseFloat(filters.rating)) {
        return false;
      }

      if (filters.category && listing.category !== filters.category) {
        return false;
      }

      if (filters.budget) {
        if (filters.budget === "budget" && listingPrice >= 1000) return false;
        if (filters.budget === "mid" && (listingPrice < 1000 || listingPrice >= 3000)) return false;
        if (filters.budget === "luxury" && listingPrice < 3000) return false;
      }

      if (filters.region && filters.region !== "All Regions") {
        const matchesRegion = (() => {
          if (filters.region === "Asia") return listing.location.includes("India") || listing.location.includes("Thailand");
          return false;
        })();
        if (!matchesRegion) return false;
      }

      if (filters.type && filters.type !== "All Types") {
        if (!listing.name.toLowerCase().includes(filters.type.toLowerCase()) && listing.category !== filters.type) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  const handleFilterChange = (newFilters: any) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleSidebarFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: "",
      priceRange: [0, 5000],
      rating: "",
      category: "",
      location: "",
      budget: "",
      region: "",
      type: "",
    });
  };

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <GoaStyleHeader />

      <div className="pt-16">
        <div className="bg-white border-b-2 border-gray-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <BackButton />
            <div className="mt-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Food</h1>
              <p className="text-lg text-gray-600">Local cuisine and restaurants</p>
            </div>
          </div>
        </div>

        <GenericFilters 
          onFilterChange={handleFilterChange}
          filterOptions={{
            showPrice: true,
            showRating: true,
            showCategory: true,
            showLocation: true,
            categories: categories,
          }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="lg:sticky lg:top-24">
                <GenericSidebarFilters
                  filters={filters}
                  onFilterChange={handleSidebarFilterChange}
                  onResetFilters={handleResetFilters}
                  filterOptions={{
                    showBudget: true,
                    showRegion: true,
                    showType: true,
                    types: cuisineTypes,
                  }}
                />
              </div>
            </div>

            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Showing {filteredListings.length} restaurant{filteredListings.length !== 1 ? "s" : ""}
                </p>
              </div>

              {filteredListings.length > 0 ? (
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {filteredListings.map((listing) => (
                    <ListingCard key={listing.id} {...listing} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500 text-lg">No restaurants found matching your filters.</p>
                  <button
                    onClick={handleResetFilters}
                    className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

