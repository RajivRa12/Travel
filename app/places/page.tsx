"use client";

import { useState, useMemo } from "react";
import GoaStyleHeader from "../components/travel/GoaStyleHeader";
import MobileBottomNav from "../components/travel/MobileBottomNav";
import BackButton from "../components/travel/BackButton";
import GenericFilters from "../components/travel/GenericFilters";
import GenericSidebarFilters from "../components/travel/GenericSidebarFilters";
import ListingCard from "../components/travel/ListingCard";
import Footer from "../components/travel/Footer";
import { places } from "../data/mockData";

export default function PlacesPage() {
  const [filters, setFilters] = useState({
    search: "",
    rating: "",
    category: "",
    location: "",
    region: "",
    type: "",
  });

  const categories = Array.from(new Set(places.map((p) => p.category)));

  // Filter listings
  const filteredListings = useMemo(() => {
    return places.filter((listing) => {
      // Location filter
      if (filters.location && listing.location && !listing.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Rating filter
      if (filters.rating && listing.rating) {
        const listingRating = parseFloat(listing.rating);
        if (listingRating < parseFloat(filters.rating)) {
          return false;
        }
      }

      // Category filter
      if (filters.category && listing.category !== filters.category) {
        return false;
      }

      // Region filter
      if (filters.region && filters.region !== "All Regions") {
        const location = listing.location || "";
        const matchesRegion = (() => {
          if (filters.region === "Asia") return location.includes("India") || location.includes("Thailand") || location.includes("Japan");
          if (filters.region === "Europe") return location.includes("Paris") || location.includes("France");
          return false;
        })();
        if (!matchesRegion) return false;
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
      rating: "",
      category: "",
      location: "",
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
        {/* Header Section */}
        <div className="bg-white border-b-2 border-gray-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
            <BackButton />
            <div className="mt-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Places</h1>
              <p className="text-lg text-gray-600">Discover amazing destinations around the world</p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <GenericFilters 
          onFilterChange={handleFilterChange}
          filterOptions={{
            showPrice: false,
            showRating: true,
            showCategory: true,
            showLocation: true,
            categories: categories,
          }}
        />

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="lg:sticky lg:top-24">
                <GenericSidebarFilters
                  filters={filters}
                  onFilterChange={handleSidebarFilterChange}
                  onResetFilters={handleResetFilters}
                  filterOptions={{
                    showBudget: false,
                    showRegion: true,
                    showType: false,
                  }}
                />
              </div>
            </div>

            {/* Listings Grid */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Showing {filteredListings.length} place{filteredListings.length !== 1 ? "s" : ""}
                </p>
              </div>

              {filteredListings.length > 0 ? (
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {filteredListings.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      id={listing.id}
                      name={listing.name}
                      image={listing.image}
                      description={listing.description}
                      category={listing.category}
                      location={listing.location}
                      rating={listing.rating}
                      href={listing.href}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500 text-lg">No places found matching your filters.</p>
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

