"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import GoaStyleHeader from "../components/travel/GoaStyleHeader";
import MobileBottomNav from "../components/travel/MobileBottomNav";
import BackButton from "../components/travel/BackButton";
import EnhancedSearch from "../components/travel/EnhancedSearch";
import AdvancedFilters from "../components/travel/AdvancedFilters";
import ViewToggle from "../components/travel/ViewToggle";
import GoaStyleCard from "../components/travel/GoaStyleCard";
import ListCard from "../components/travel/ListCard";
import MapView from "../components/travel/MapView";
import Footer from "../components/travel/Footer";
import { hotels } from "../data/mockData";

type ViewMode = "grid" | "list" | "map";

function HotelsContent() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filters, setFilters] = useState<any>(null);

  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkin");
  const checkOut = searchParams.get("checkout");
  const guests = searchParams.get("guests");

  const listings = hotels;

  // Filter listings based on active filters
  const filteredListings = listings.filter((listing) => {
    if (!filters) return true;

    // Price filter
    if (filters.priceRange) {
      const price = parseInt(listing.price.replace(/[₹,]/g, "").split("/")[0]);
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false;
      }
    }

    // Rating filter
    if (filters.rating) {
      const rating = parseFloat(listing.rating);
      if (rating < filters.rating) {
        return false;
      }
    }

    // Location filter
    if (filters.locations && filters.locations.length > 0) {
      const matchesLocation = filters.locations.some((loc: string) =>
        listing.location.toLowerCase().includes(loc.toLowerCase())
      );
      if (!matchesLocation) {
        return false;
      }
    }

    return true;
  });

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <GoaStyleHeader />
      
      <div className="pt-16">
        {/* Search Bar */}
        <div className="bg-white border-b border-gray-200 py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BackButton />
            <div className="mt-4">
              <EnhancedSearch />
            </div>
            {(destination || checkIn || checkOut || guests) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {destination && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    📍 {destination}
                  </span>
                )}
                {checkIn && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    📅 Check-in: {checkIn}
                  </span>
                )}
                {checkOut && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    📅 Check-out: {checkOut}
                  </span>
                )}
                {guests && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    👥 {guests} {guests === "1" ? "Guest" : "Guests"}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <AdvancedFilters onFilterChange={setFilters} />

        {/* View Toggle */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ViewToggle viewMode={viewMode} onViewChange={setViewMode} resultCount={filteredListings.length} />
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {viewMode === "map" ? (
            <MapView listings={filteredListings} />
          ) : viewMode === "list" ? (
            <div className="space-y-4">
              {filteredListings.map((listing) => (
                <ListCard key={listing.id} {...listing} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredListings.map((listing) => (
                <GoaStyleCard key={listing.id} {...listing} />
              ))}
            </div>
          )}

          {filteredListings.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No listings found matching your filters.</p>
              <button
                onClick={() => setFilters(null)}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

export default function HotelsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
        <GoaStyleHeader />
        <div className="pt-16 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    }>
      <HotelsContent />
    </Suspense>
  );
}

