"use client";

import { use } from "react";
import GoaStyleHeader from "../../../../../components/travel/GoaStyleHeader";
import MobileBottomNav from "../../../../../components/travel/MobileBottomNav";
import BackButton from "../../../../../components/travel/BackButton";
import PhotoGallery from "../../../../../components/travel/PhotoGallery";
import ReviewsSection from "../../../../../components/travel/ReviewsSection";
import TrustBadge from "../../../../../components/travel/TrustBadge";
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

  // Mock listing data with trust elements
  const listing = {
    name: "Luxury Beach Resort",
    category: categoryName,
    location: `${stateName}, ${resolvedParams.country.charAt(0).toUpperCase() + resolvedParams.country.slice(1)}`,
    price: "₹9,960/night",
    rating: "4.9",
    reviews: 234,
    verified: true,
    badges: ["verified", "top-rated", "popular"] as const,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200",
      "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=1200",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200",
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
    cancellationPolicy: {
      type: "Free cancellation",
      details: "Cancel before 24 hours of check-in for a full refund. No cancellation fees.",
      flexible: true,
    },
  };

  // Mock reviews data
  const reviews = [
    {
      id: "1",
      userName: "Sarah Johnson",
      userAvatar: "SJ",
      rating: 5,
      date: "2 weeks ago",
      comment: "Absolutely amazing experience! The beachfront location was perfect and the service was exceptional. Highly recommend!",
      verified: true,
    },
    {
      id: "2",
      userName: "Michael Chen",
      userAvatar: "MC",
      rating: 5,
      date: "1 month ago",
      comment: "Best resort we've stayed at. The infinity pool with ocean views is breathtaking. Staff went above and beyond.",
      verified: true,
    },
    {
      id: "3",
      userName: "Emily Rodriguez",
      userAvatar: "ER",
      rating: 4.5,
      date: "2 months ago",
      comment: "Beautiful property with great amenities. The spa was wonderful. Only minor issue was the WiFi speed in some areas.",
      verified: false,
    },
    {
      id: "4",
      userName: "David Kim",
      userAvatar: "DK",
      rating: 5,
      date: "3 months ago",
      comment: "Perfect for a romantic getaway. The rooms are spacious and the beach access is incredible. Will definitely return!",
      verified: true,
    },
    {
      id: "5",
      userName: "Lisa Anderson",
      userAvatar: "LA",
      rating: 4.8,
      date: "4 months ago",
      comment: "Great value for money. The restaurant food was excellent and the location is unbeatable. Highly satisfied!",
      verified: true,
    },
  ];

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <GoaStyleHeader />

      <div className="pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <BackButton />
        </div>

        {/* Photo Gallery */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
          <PhotoGallery images={listing.images} title={listing.name} />
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2">
              {/* Title and Badges */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{listing.name}</h1>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="font-semibold text-gray-900">{listing.rating}</span>
                        <span className="text-gray-600">({listing.reviews} reviews)</span>
                      </div>
                      {listing.verified && (
                        <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {listing.location}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {listing.badges.map((badge) => (
                    <TrustBadge key={badge} type={badge} />
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About this place</h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{listing.description}</p>
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What this place offers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {listing.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {listing.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cancellation Policy */}
              <div className="mb-8 p-6 bg-green-50 border-2 border-green-200 rounded-xl">
                <div className="flex items-start gap-3 mb-2">
                  <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-bold text-green-900 mb-1">{listing.cancellationPolicy.type}</h3>
                    <p className="text-green-700 text-sm">{listing.cancellationPolicy.details}</p>
                  </div>
                </div>
              </div>

              {/* Reviews Section */}
              <ReviewsSection reviews={reviews} averageRating={averageRating} totalReviews={listing.reviews} />
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">{listing.price}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>★ {listing.rating}</span>
                    <span>•</span>
                    <span>{listing.reviews} reviews</span>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Check-in</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Check-out</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Guests</label>
                    <select className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests</option>
                    </select>
                  </div>
                </div>

                <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors mb-4">
                  Book Now
                </button>
                <button className="w-full py-4 bg-white border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors">
                  Enquire
                </button>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-600 text-center">
                    You won't be charged yet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

