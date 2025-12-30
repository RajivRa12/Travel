"use client";

import { use } from "react";
import Header from "../../../../../components/travel/Header";
import MobileBottomNav from "../../../../../components/travel/MobileBottomNav";
import BackButton from "../../../../../components/travel/BackButton";
import Footer from "../../../../../components/travel/Footer";

interface PageProps {
  params: Promise<{
    country: string;
    state: string;
    category: string;
    id: string;
  }>;
}

export default function ListingDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const categoryName = resolvedParams.category.charAt(0).toUpperCase() + resolvedParams.category.slice(1);
  const stateName = resolvedParams.state
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Mock listing data
  const listing = {
    name: "Luxury Beach Resort",
    category: categoryName,
    location: `${stateName}, ${resolvedParams.country.charAt(0).toUpperCase() + resolvedParams.country.slice(1)}`,
    price: "₹9,960/night",
    rating: "4.9",
    reviews: 234,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200",
    ],
    description: `Experience the ultimate in luxury and comfort at our stunning beachfront resort. 
      Nestled along pristine white sand beaches, this property offers breathtaking ocean views, 
      world-class amenities, and exceptional service. Each room is elegantly designed with modern 
      furnishings and features private balconies overlooking the turquoise waters.`,
    highlights: [
      "Beachfront location with private access",
      "Infinity pool with ocean views",
      "Spa and wellness center",
      "Fine dining restaurant",
      "Water sports equipment available",
      "24/7 concierge service",
    ],
    amenities: [
      "Free WiFi",
      "Air Conditioning",
      "Swimming Pool",
      "Restaurant",
      "Spa",
      "Parking",
      "Room Service",
      "Beach Access",
    ],
  };

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <Header />

      {/* Back Button */}
      <div className="px-4 pt-4 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <BackButton />
      </div>

      {/* Image Gallery */}
      <section className="relative bg-gray-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[600px] overflow-hidden">
          <div className="relative h-64 md:h-[600px]">
            <img
              src={listing.images[0]}
              alt={listing.name}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 h-64 md:h-[600px]">
            {listing.images.slice(1, 3).map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image}
                  alt={`${listing.name} ${index + 2}`}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-4 py-8 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2">
            {/* Title and Category */}
            <div className="mb-6">
              <span className="px-3 py-1 text-sm font-semibold text-white bg-sky-600 rounded-full">
                {listing.category}
              </span>
              <h1 className="mt-4 mb-2 text-4xl font-bold text-gray-800">
                {listing.name}
              </h1>
              <div className="flex items-center gap-4 text-gray-600">
                <span className="flex items-center">
                  <span className="mr-1">📍</span>
                  {listing.location}
                </span>
                <span className="flex items-center">
                  <span className="mr-1">⭐</span>
                  {listing.rating} ({listing.reviews} reviews)
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8 p-6 bg-white rounded-2xl shadow-md">
              <h2 className="mb-4 text-2xl font-semibold text-gray-800">About</h2>
              <p className="leading-relaxed text-gray-700">{listing.description}</p>
            </div>

            {/* Highlights */}
            <div className="mb-8 p-6 bg-white rounded-2xl shadow-md">
              <h2 className="mb-4 text-2xl font-semibold text-gray-800">Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {listing.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <span className="mr-2 text-sky-600">✓</span>
                    {highlight}
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="mb-8 p-6 bg-white rounded-2xl shadow-md">
              <h2 className="mb-4 text-2xl font-semibold text-gray-800">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {listing.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <span className="mr-2">✨</span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 bg-white rounded-2xl shadow-lg">
              <div className="mb-6">
                <div className="mb-4 text-3xl font-bold text-sky-600">{listing.price}</div>
                <div className="flex items-center text-gray-600">
                  <span className="mr-1">⭐</span>
                  {listing.rating} ({listing.reviews} reviews)
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full px-6 py-4 text-lg font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors shadow-md">
                  Book Now
                </button>
                <button className="w-full px-6 py-4 text-lg font-semibold text-sky-600 bg-white border-2 border-sky-600 rounded-lg hover:bg-sky-50 transition-colors">
                  Enquire
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="mb-3 text-lg font-semibold text-gray-800">Exclusive Offers</h3>
                <div className="p-4 bg-sky-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold text-sky-600">Special Deal:</span> Book for 3+
                    nights and get 15% off!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

