"use client";

import { useState, useMemo } from "react";
import GoaStyleHeader from "../components/travel/GoaStyleHeader";
import MobileBottomNav from "../components/travel/MobileBottomNav";
import BackButton from "../components/travel/BackButton";
import TourFilters from "../components/travel/TourFilters";
import TourSidebarFilters from "../components/travel/TourSidebarFilters";
import TourCard from "../components/travel/TourCard";
import Pagination from "../components/travel/Pagination";
import Footer from "../components/travel/Footer";

export default function ToursPage() {
  const [filters, setFilters] = useState({
    priceRange: [0, 200000],
    days: "",
    category: "",
    budget: "",
    region: "",
    activityType: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Mock tour data
  const allTours = [
    {
      id: "1",
      name: "Golden Triangle Tour - Delhi, Agra & Jaipur",
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600",
      destination: "Delhi, Agra, Jaipur",
      price: "₹74,617",
      duration: "7 Days / 6 Nights",
      rating: "4.9",
      reviews: 234,
      category: "Cultural",
      highlights: ["Taj Mahal visit", "Amber Fort", "City Palace", "Qutub Minar"],
      href: "/country/india/packages/1",
    },
    {
      id: "2",
      name: "Goa Beach Paradise - 5 Days",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      destination: "Goa, India",
      price: "₹53,867",
      duration: "5 Days / 4 Nights",
      rating: "4.8",
      reviews: 189,
      category: "Beach",
      highlights: ["Beach hopping", "Water sports", "Nightlife", "Local cuisine"],
      href: "/country/india/goa/packages/2",
    },
    {
      id: "3",
      name: "Kerala Backwaters & Spice Plantations",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600",
      destination: "Kerala, India",
      price: "₹89,450",
      duration: "8 Days / 7 Nights",
      rating: "4.9",
      reviews: 312,
      category: "Cultural",
      highlights: ["Houseboat stay", "Spice plantation", "Ayurveda spa", "Tea gardens"],
      href: "/country/india/kerala/packages/3",
    },
    {
      id: "4",
      name: "Himalayan Adventure Trek",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      destination: "Himachal Pradesh",
      price: "₹45,200",
      duration: "6 Days / 5 Nights",
      rating: "4.7",
      reviews: 156,
      category: "Adventure",
      highlights: ["Mountain trekking", "Camping", "Stargazing", "Local culture"],
      href: "/country/india/himachal-pradesh/packages/4",
    },
    {
      id: "5",
      name: "Rajasthan Royal Experience",
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600",
      destination: "Rajasthan, India",
      price: "₹1,07,817",
      duration: "10 Days / 9 Nights",
      rating: "4.9",
      reviews: 278,
      category: "Cultural",
      highlights: ["Palace hotels", "Desert safari", "Folk performances", "Heritage sites"],
      href: "/country/india/rajasthan/packages/5",
    },
    {
      id: "6",
      name: "Thailand Beach & Temple Tour",
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600",
      destination: "Bangkok, Phuket",
      price: "₹1,25,000",
      duration: "9 Days / 8 Nights",
      rating: "4.8",
      reviews: 445,
      category: "Beach",
      highlights: ["Temple visits", "Beach relaxation", "Island hopping", "Thai cuisine"],
      href: "/country/thailand/packages/6",
    },
    {
      id: "7",
      name: "Wildlife Safari - Ranthambore",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      destination: "Rajasthan, India",
      price: "₹38,500",
      duration: "4 Days / 3 Nights",
      rating: "4.6",
      reviews: 198,
      category: "Wildlife",
      highlights: ["Tiger spotting", "Safari rides", "Nature walks", "Photography"],
      href: "/country/india/rajasthan/packages/7",
    },
    {
      id: "8",
      name: "Spiritual Journey - Varanasi & Haridwar",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600",
      destination: "Uttar Pradesh, Uttarakhand",
      price: "₹32,800",
      duration: "5 Days / 4 Nights",
      rating: "4.7",
      reviews: 167,
      category: "Pilgrimage",
      highlights: ["Ganga Aarti", "Temple visits", "Yoga sessions", "Spiritual guidance"],
      href: "/country/india/packages/8",
    },
    {
      id: "9",
      name: "Ladakh Adventure - Land of High Passes",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      destination: "Ladakh, India",
      price: "₹95,000",
      duration: "12 Days / 11 Nights",
      rating: "4.9",
      reviews: 289,
      category: "Adventure",
      highlights: ["High altitude lakes", "Buddhist monasteries", "Mountain passes", "Adventure activities"],
      href: "/country/india/ladakh/packages/9",
    },
    {
      id: "10",
      name: "Honeymoon Special - Andaman Islands",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      destination: "Andaman Islands",
      price: "₹1,15,000",
      duration: "7 Days / 6 Nights",
      rating: "4.8",
      reviews: 223,
      category: "Honeymoon",
      highlights: ["Private beaches", "Romantic dinners", "Water activities", "Luxury resorts"],
      href: "/country/india/andaman/packages/10",
    },
    {
      id: "11",
      name: "Family Fun - Ooty & Coorg",
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600",
      destination: "Tamil Nadu, Karnataka",
      price: "₹42,500",
      duration: "6 Days / 5 Nights",
      rating: "4.7",
      reviews: 201,
      category: "Family",
      highlights: ["Toy train ride", "Coffee plantations", "Boating", "Family activities"],
      href: "/country/india/packages/11",
    },
    {
      id: "12",
      name: "Northeast Explorer - Meghalaya",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600",
      destination: "Meghalaya, India",
      price: "₹67,800",
      duration: "8 Days / 7 Nights",
      rating: "4.8",
      reviews: 145,
      category: "Adventure",
      highlights: ["Living root bridges", "Waterfalls", "Cave exploration", "Local tribes"],
      href: "/country/india/meghalaya/packages/12",
    },
    {
      id: "13",
      name: "Japan Cultural Immersion",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
      destination: "Tokyo, Kyoto, Osaka",
      price: "₹2,45,000",
      duration: "10 Days / 9 Nights",
      rating: "4.9",
      reviews: 356,
      category: "Cultural",
      highlights: ["Temple visits", "Cherry blossoms", "Bullet train", "Traditional experiences"],
      href: "/country/japan/packages/13",
    },
    {
      id: "14",
      name: "France Romantic Getaway",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600",
      destination: "Paris, Nice",
      price: "₹2,85,000",
      duration: "8 Days / 7 Nights",
      rating: "4.8",
      reviews: 412,
      category: "Honeymoon",
      highlights: ["Eiffel Tower", "Louvre Museum", "French Riviera", "Wine tasting"],
      href: "/country/france/packages/14",
    },
    {
      id: "15",
      name: "Budget Backpacker - North India",
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600",
      destination: "Delhi, Manali, Dharamshala",
      price: "₹18,500",
      duration: "10 Days / 9 Nights",
      rating: "4.5",
      reviews: 189,
      category: "Adventure",
      highlights: ["Budget stays", "Local transport", "Mountain views", "Cultural sites"],
      href: "/country/india/packages/15",
    },
  ];

  // Filter tours
  const filteredTours = useMemo(() => {
    return allTours.filter((tour) => {
      // Calculate tour price once
      const tourPrice = parseInt(tour.price.replace(/[₹,]/g, ""));

      // Price filter
      if (filters.priceRange[1] < 200000) {
        if (tourPrice < filters.priceRange[0] || tourPrice > filters.priceRange[1]) {
          return false;
        }
      }

      // Days filter
      if (filters.days) {
        const tourDays = parseInt(tour.duration.split(" ")[0]);
        if (filters.days === "1-3" && (tourDays < 1 || tourDays > 3)) return false;
        if (filters.days === "4-7" && (tourDays < 4 || tourDays > 7)) return false;
        if (filters.days === "8-14" && (tourDays < 8 || tourDays > 14)) return false;
        if (filters.days === "15+" && tourDays < 15) return false;
      }

      // Category filter
      if (filters.category && tour.category !== filters.category) {
        return false;
      }

      // Budget filter
      if (filters.budget) {
        if (filters.budget === "budget" && tourPrice >= 25000) return false;
        if (filters.budget === "mid" && (tourPrice < 25000 || tourPrice >= 75000)) return false;
        if (filters.budget === "luxury" && (tourPrice < 75000 || tourPrice >= 150000)) return false;
        if (filters.budget === "premium" && tourPrice < 150000) return false;
      }

      // Region filter
      if (filters.region && filters.region !== "All Regions") {
        const matchesRegion = (() => {
          if (filters.region === "Asia") return tour.destination.includes("India") || tour.destination.includes("Thailand") || tour.destination.includes("Japan") || tour.destination.includes("Bali");
          if (filters.region === "Europe") return tour.destination.includes("Paris") || tour.destination.includes("France") || tour.destination.includes("Italy");
          if (filters.region === "America") return tour.destination.includes("USA") || tour.destination.includes("America");
          if (filters.region === "Africa") return tour.destination.includes("Africa") || tour.destination.includes("Safari");
          if (filters.region === "Oceania") return tour.destination.includes("Australia") || tour.destination.includes("New Zealand");
          if (filters.region === "Middle East") return tour.destination.includes("Dubai") || tour.destination.includes("UAE");
          return false;
        })();
        if (!matchesRegion) return false;
      }

      // Activity type filter
      if (filters.activityType && filters.activityType !== "All Activities") {
        const matchesActivity = (() => {
          if (filters.activityType === "Sightseeing") return tour.category === "Cultural" || tour.name.includes("Tour");
          if (filters.activityType === "Cultural") return tour.category === "Cultural" || tour.highlights.some((h: string) => h.toLowerCase().includes("culture") || h.toLowerCase().includes("heritage"));
          if (filters.activityType === "Beach") return tour.category === "Beach" || tour.name.includes("Beach") || tour.destination.includes("Goa");
          if (filters.activityType === "Wildlife") return tour.category === "Wildlife" || tour.name.includes("Safari") || tour.name.includes("Wildlife");
          if (filters.activityType === "Adventure") return tour.category === "Adventure" || tour.name.includes("Adventure") || tour.name.includes("Trek");
          if (filters.activityType === "Hiking") return tour.name.includes("Trek") || tour.name.includes("Hiking") || tour.name.includes("Mountain");
          if (filters.activityType === "Food Tours") return tour.name.includes("Food") || tour.name.includes("Cuisine") || tour.highlights.some((h: string) => h.toLowerCase().includes("food"));
          if (filters.activityType === "Shopping") return tour.highlights.some((h: string) => h.toLowerCase().includes("shopping"));
          if (filters.activityType === "Relaxation") return tour.category === "Honeymoon" || tour.name.includes("Spa") || tour.name.includes("Relax");
          if (filters.activityType === "Nature") return tour.category === "Wildlife" || tour.name.includes("Nature") || tour.name.includes("National Park");
          return false;
        })();
        if (!matchesActivity) return false;
      }

      return true;
    });
  }, [filters]);

  // Pagination
  const totalPages = Math.ceil(filteredTours.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTours = filteredTours.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleSidebarFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    const resetFilters = {
      priceRange: [0, 200000],
      days: "",
      category: "",
      budget: "",
      region: "",
      activityType: "",
    };
    setFilters(resetFilters);
    setCurrentPage(1);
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
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Tours & Travel Packages</h1>
              <p className="text-lg text-gray-600">Discover amazing tour packages for your next adventure</p>
            </div>
          </div>
        </div>

        {/* Filter Bar - Top Filters */}
        <div className="bg-white border-b-2 border-gray-200">
          <TourFilters onFilterChange={handleFilterChange} />
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters - Visible on all screens */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="lg:sticky lg:top-24">
                <TourSidebarFilters 
                  filters={filters} 
                  onFilterChange={handleSidebarFilterChange}
                  onResetFilters={handleResetFilters}
                />
              </div>
            </div>

            {/* Tour Grid */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredTours.length)} of {filteredTours.length} tours
                </p>
              </div>

              {paginatedTours.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {paginatedTours.map((tour) => (
                      <TourCard key={tour.id} {...tour} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                    />
                  )}
                </>
              ) : (
                <div className="text-center py-16">
                  <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No tours found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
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

