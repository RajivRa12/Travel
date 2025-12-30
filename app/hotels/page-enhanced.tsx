"use client";

import { useState } from "react";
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

type ViewMode = "grid" | "list" | "map";

export default function HotelsPage() {
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filters, setFilters] = useState<any>(null);

  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkin");
  const checkOut = searchParams.get("checkout");
  const guests = searchParams.get("guests");

  const listings = [
    {
      id: "1",
      name: "Luxury Beach Resort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Luxury beachfront resort with modern amenities and stunning ocean views",
      category: "Hotels",
      location: "Goa, India",
      price: "₹9,960/night",
      rating: "4.9",
      href: "/country/india/goa/hotels/1",
    },
    {
      id: "2",
      name: "Mountain View Hotel",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      description: "Peaceful retreat with breathtaking mountain views and cozy rooms",
      category: "Hotels",
      location: "Himachal Pradesh, India",
      price: "₹6,640/night",
      rating: "4.7",
      href: "/country/india/himachal-pradesh/hotels/2",
    },
    {
      id: "3",
      name: "City Center Boutique",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Charming boutique hotel in the heart of the city",
      category: "Hotels",
      location: "Bangkok, Thailand",
      price: "₹7,885/night",
      rating: "4.8",
      href: "/country/thailand/bangkok/hotels/3",
    },
    {
      id: "4",
      name: "Riverside Retreat",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
      description: "Serene location by the river with beautiful gardens",
      category: "Hotels",
      location: "Goa, India",
      price: "₹9,130/night",
      rating: "4.6",
      href: "/country/india/goa/hotels/4",
    },
    {
      id: "5",
      name: "Ocean Breeze Resort",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Beachfront property with infinity pool and spa",
      category: "Hotels",
      location: "Goa, India",
      price: "₹12,450/night",
      rating: "4.9",
      href: "/country/india/goa/hotels/5",
    },
    {
      id: "6",
      name: "Heritage Palace Hotel",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      description: "Historic palace converted into luxury hotel",
      category: "Hotels",
      location: "Rajasthan, India",
      price: "₹15,200/night",
      rating: "4.8",
      href: "/country/india/rajasthan/hotels/6",
    },
  ];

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

