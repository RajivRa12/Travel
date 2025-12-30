"use client";

import { useState } from "react";
import CleanHeader from "./CleanHeader";
import MobileBottomNav from "./MobileBottomNav";
import HeroSection from "./HeroSection";
import CleanCategoryCard from "./CleanCategoryCard";
import CountryCard from "./CountryCard";
import CleanCard from "./CleanCard";
import Footer from "./Footer";

export default function OptimizedHomePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const categories = [
    { name: "Places", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600", href: "/places", description: "Discover destinations" },
    { name: "Activities", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", href: "/activities", description: "Exciting experiences" },
    { name: "Events", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600", href: "/events", description: "Festivals & events" },
    { name: "Rentals", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600", href: "/rentals", description: "Cabs, cars & bikes" },
    { name: "Food", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600", href: "/food", description: "Local cuisine" },
    { name: "Hotels", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", href: "/hotels", description: "Comfortable stays" },
    { name: "Packages", image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", href: "/packages", description: "Travel packages" },
  ];

  const countries = [
    { name: "India", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", statesCount: 28, href: "/country/india" },
    { name: "Thailand", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800", statesCount: 77, href: "/country/thailand" },
    { name: "Japan", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800", statesCount: 47, href: "/country/japan" },
    { name: "France", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800", statesCount: 18, href: "/country/france" },
  ];

  const trendingListings = [
    { id: "1", name: "Luxury Beach Resort", location: "Goa, India", price: "₹9,960/night", rating: "4.9", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", description: "Stunning beachfront property", href: "/country/india/goa/hotels/1" },
    { id: "2", name: "Golden Triangle Tour", location: "India", price: "₹74,617", rating: "4.9", image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", description: "7-day cultural tour", href: "/country/india/packages/1" },
    { id: "3", name: "Sunset Cruise", location: "Goa, India", price: "₹4,067", rating: "4.8", image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600", description: "Breathtaking sunset experience", href: "/country/india/goa/activities/1" },
    { id: "4", name: "Mountain View Hotel", location: "Himachal Pradesh", price: "₹6,640/night", rating: "4.7", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600", description: "Peaceful mountain retreat", href: "/country/india/himachal-pradesh/hotels/2" },
    { id: "5", name: "Beach Paradise", location: "Goa, India", price: "₹53,867", rating: "4.8", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", description: "5-day beach vacation", href: "/country/india/goa/packages/2" },
    { id: "6", name: "Trekking Adventure", location: "Himalayas", price: "₹6,557", rating: "4.9", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", description: "Adventure in the mountains", href: "/country/india/himachal-pradesh/activities/2" },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <CleanHeader />
      
      {/* Hero with Search - Primary CTA */}
      <div className="mb-20">
        <HeroSection />
      </div>

      {/* Featured Destinations - Visual First */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Explore Destinations</h2>
          <p className="text-lg text-gray-600">Discover amazing countries and regions</p>
        </div>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((country) => (
            <CountryCard key={country.name} {...country} />
          ))}
        </div>
      </section>

      {/* Quick Category Access */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8 bg-gray-50">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Browse by Category</h2>
          <p className="text-lg text-gray-600">Find exactly what you're looking for</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {categories.map((category) => (
            <CleanCategoryCard key={category.name} {...category} />
          ))}
        </div>
      </section>

      {/* Trending Now - Mixed Categories */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Trending Now</h2>
            <p className="text-lg text-gray-600">Popular choices this week</p>
          </div>
          <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === "grid" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === "list" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
              }`}
            >
              List
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingListings.map((item) => (
              <CleanCard key={item.id} {...item} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {trendingListings.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white rounded-xl p-4 border border-gray-100 hover:shadow-lg transition-shadow">
                <img src={item.image} alt={item.name} className="w-32 h-32 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.location}</p>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">{item.price}</span>
                    <span className="flex items-center text-sm text-gray-600">
                      ⭐ {item.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

