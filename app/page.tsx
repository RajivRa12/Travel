"use client";

import { useState, useMemo } from "react";
import GoaStyleHeader from "./components/travel/GoaStyleHeader";
import MobileBottomNav from "./components/travel/MobileBottomNav";
import GoaStyleHero from "./components/travel/GoaStyleHero";
import GoaStyleCategoryCard from "./components/travel/GoaStyleCategoryCard";
import CountryCard from "./components/travel/CountryCard";
import GoaStyleCard from "./components/travel/GoaStyleCard";
import ScrollableOffers from "./components/travel/ScrollableOffers";
import FilterSidebar from "./components/travel/FilterSidebar";
import HomeFilters from "./components/travel/HomeFilters";
import Footer from "./components/travel/Footer";
import { categories, countries, hotels, packages, activities } from "./data/mockData";

export default function Home() {
  // Top filter state
  const [topFilters, setTopFilters] = useState({
    priceRange: 200000,
    days: "",
    category: "",
  });

  // Sidebar filter state
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedActivity, setSelectedActivity] = useState("all");

  const handleTopFilterChange = (key: string, value: any) => {
    setTopFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setSelectedBudget("all");
    setSelectedRegion("all");
    setSelectedActivity("all");
    setTopFilters({
      priceRange: 200000,
      days: "",
      category: "",
    });
  };

  // Filter logic
  const filterItem = (item: any) => {
    // Price filter
    if (topFilters.priceRange < 200000) {
      const itemPrice = parseInt(item.price?.replace(/[₹,]/g, "").split("/")[0] || "0");
      if (itemPrice > topFilters.priceRange) return false;
    }

    // Days/Duration filter
    if (topFilters.days) {
      const duration = item.duration || "";
      const daysMatch = duration.match(/\d+/);
      if (daysMatch) {
        const itemDays = parseInt(daysMatch[0]);
        if (topFilters.days === "1-3" && (itemDays < 1 || itemDays > 3)) return false;
        if (topFilters.days === "4-7" && (itemDays < 4 || itemDays > 7)) return false;
        if (topFilters.days === "8-14" && (itemDays < 8 || itemDays > 14)) return false;
        if (topFilters.days === "15+" && itemDays < 15) return false;
      }
    }

    // Category filter
    if (topFilters.category && item.category !== topFilters.category) {
      return false;
    }

    // Budget filter
    if (selectedBudget !== "all") {
      const itemPrice = parseInt(item.price?.replace(/[₹,]/g, "").split("/")[0] || "0");
      if (selectedBudget === "budget" && itemPrice >= 25000) return false;
      if (selectedBudget === "mid-range" && (itemPrice < 25000 || itemPrice >= 75000)) return false;
      if (selectedBudget === "luxury" && itemPrice < 75000) return false;
    }

    // Region filter
    if (selectedRegion !== "all") {
      const location = (item.location || item.destination || "").toLowerCase();
      const regionMap: { [key: string]: string[] } = {
        "asia": ["india", "thailand", "japan", "bali"],
        "europe": ["paris", "france", "italy"],
        "america": ["usa", "america"],
        "africa": ["africa"],
        "oceania": ["australia", "new zealand"],
        "middle-east": ["dubai", "uae"],
      };
      const regions = regionMap[selectedRegion] || [];
      if (!regions.some(r => location.includes(r))) return false;
    }

    // Activity filter
    if (selectedActivity !== "all") {
      const activityMap: { [key: string]: string[] } = {
        "sightseeing": ["tour", "sightseeing"],
        "cultural": ["cultural", "heritage", "temple"],
        "beach": ["beach"],
        "wildlife": ["wildlife", "safari"],
        "adventure": ["adventure", "trek"],
        "hiking": ["hiking", "trek", "mountain"],
        "food-tours": ["food", "cuisine"],
        "shopping": ["shopping"],
        "relaxation": ["spa", "relax"],
        "nature": ["nature", "national park"],
      };
      const keywords = activityMap[selectedActivity] || [];
      const itemText = (item.name + " " + (item.description || "") + " " + (item.category || "")).toLowerCase();
      if (!keywords.some(k => itemText.includes(k))) return false;
    }

    return true;
  };

  // Filtered items
  const filteredHotels = useMemo(() => hotels.filter(filterItem), [topFilters, selectedBudget, selectedRegion, selectedActivity]);
  const filteredTours = useMemo(() => packages.filter(filterItem), [topFilters, selectedBudget, selectedRegion, selectedActivity]);
  const filteredActivities = useMemo(() => activities.filter(filterItem), [topFilters, selectedBudget, selectedRegion, selectedActivity]);

  // Featured items (limited)
  const featuredHotels = filteredHotels.slice(0, 4);
  const featuredTours = filteredTours.slice(0, 3);
  const featuredActivities = filteredActivities.slice(0, 3);

  // Exclusive Offers
  const exclusiveOffers = [
    {
      id: "1",
      title: "Tropical Paradise Getaway",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
      badge: {
        text: "50% OFF",
        color: "red" as const,
      },
      description: "7 days in luxury beachfront resorts with all meals included",
      price: "From ₹74,617",
      buttonText: "Book Now",
      href: "/country/india/goa/packages/2",
    },
    {
      id: "2",
      title: "Adventure Explorer Package",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
      badge: {
        text: "LIMITED TIME",
        color: "green" as const,
      },
      description: "5 days of hiking, camping, and outdoor adventures",
      price: "From ₹49,700",
      buttonText: "Explore",
      href: "/country/india/himachal-pradesh/packages/4",
    },
    {
      id: "3",
      title: "Cultural Heritage Tour",
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=1200",
      badge: {
        text: "35% OFF",
        color: "orange" as const,
      },
      description: "10-day cultural exploration covering historic monuments and temples",
      price: "From ₹1,07,817",
      buttonText: "Discover",
      href: "/country/india/packages/1",
    },
    {
      id: "4",
      title: "Luxury Mountain Retreat",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200",
      badge: {
        text: "EARLY BIRD",
        color: "blue" as const,
      },
      description: "6 days in premium mountain resorts with spa and adventure activities",
      price: "From ₹89,450",
      buttonText: "Book Now",
      href: "/country/india/himachal-pradesh/hotels/4",
    },
    {
      id: "5",
      title: "Backwaters & Beaches",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=1200",
      badge: {
        text: "40% OFF",
        color: "red" as const,
      },
      description: "8 days exploring Kerala backwaters and pristine beaches",
      price: "From ₹95,000",
      buttonText: "Explore",
      href: "/country/india/kerala/packages/3",
    },
    {
      id: "6",
      title: "Wildlife Safari Adventure",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
      badge: {
        text: "SPECIAL",
        color: "green" as const,
      },
      description: "4 days of tiger spotting and wildlife photography in national parks",
      price: "From ₹38,500",
      buttonText: "Book Now",
      href: "/country/india/rajasthan/packages/7",
    },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0 pt-16">
      <GoaStyleHeader />
      
      {/* Hero Section */}
      <GoaStyleHero />

      {/* Top Filter Bar */}
      <HomeFilters filters={topFilters} onFilterChange={handleTopFilterChange} />

      {/* Filter Sidebar Section */}
      <section className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <FilterSidebar
                selectedBudget={selectedBudget}
                setSelectedBudget={setSelectedBudget}
                selectedRegion={selectedRegion}
                setSelectedRegion={setSelectedRegion}
                selectedActivity={selectedActivity}
                setSelectedActivity={setSelectedActivity}
                onResetFilters={handleResetFilters}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">

            {/* Categories Section */}
            <section className="py-16">
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Browse by Category</h2>
                <p className="text-lg text-gray-600">Explore everything we have to offer</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                {categories.map((category) => (
                  <GoaStyleCategoryCard key={category.name} {...category} />
                ))}
              </div>
            </section>

            {/* Exclusive Offers Section - Ad Style */}
            <section className="py-12 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-yellow-400/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl" />
        
              <div className="relative z-10">
                <div className="mb-8 text-center">
                  <div className="inline-block px-4 py-1.5 bg-red-600 text-white font-black text-xs uppercase tracking-wider rounded-full mb-3">
                    🔥 Hot Deals
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Exclusive Offers
                  </h2>
                  <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto font-medium">
                    Don't miss out on these amazing deals and special packages for your next adventure
                  </p>
                </div>
                <ScrollableOffers offers={exclusiveOffers} />
              </div>
            </section>

            {/* Featured Hotels */}
            <section className="py-16 bg-gray-50">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Hotels</h2>
          <p className="text-lg text-gray-600">Top-rated accommodations for your stay</p>
        </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredHotels.map((hotel) => (
                  <GoaStyleCard key={hotel.id} {...hotel} />
                ))}
              </div>
            </section>

            {/* Featured Tours */}
            <section className="py-16">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Popular Tours</h2>
          <p className="text-lg text-gray-600">Curated experiences for unforgettable journeys</p>
        </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredTours.map((tour) => (
                  <GoaStyleCard key={tour.id} {...tour} />
                ))}
              </div>
            </section>

            {/* Featured Activities */}
            <section className="py-16 bg-gray-50">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Top Activities</h2>
          <p className="text-lg text-gray-600">Create memories that last a lifetime</p>
        </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredActivities.map((activity) => (
                  <GoaStyleCard key={activity.id} {...activity} />
                ))}
              </div>
            </section>

            {/* Countries Section */}
            <section className="py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Explore Countries</h2>
          <p className="text-lg text-gray-600">Discover amazing destinations across the globe</p>
        </div>
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {countries.map((country) => (
                  <CountryCard key={country.name} {...country} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

