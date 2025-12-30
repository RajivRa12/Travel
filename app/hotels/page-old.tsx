"use client";

import { useSearchParams } from "next/navigation";
import Header from "../components/travel/Header";
import MobileBottomNav from "../components/travel/MobileBottomNav";
import BackButton from "../components/travel/BackButton";
import ListingCard from "../components/travel/ListingCard";
import Footer from "../components/travel/Footer";

export default function HotelsPage() {
  const searchParams = useSearchParams();
  const destination = searchParams.get("destination");
  const checkIn = searchParams.get("checkin");
  const checkOut = searchParams.get("checkout");
  const guests = searchParams.get("guests");

  const listings = [
    {
      id: "1",
      name: "Beach Resort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Luxury beachfront resort with modern amenities",
      category: "Hotels",
      location: "Goa, India",
      price: "₹9,960/night",
      rating: "4.9",
      href: "/india/goa/hotels/1",
    },
    {
      id: "2",
      name: "Mountain Hotel",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      description: "Peaceful retreat with mountain views",
      category: "Hotels",
      location: "Himachal Pradesh, India",
      price: "₹6,640/night",
      rating: "4.7",
      href: "/india/himachal-pradesh/hotels/2",
    },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <Header />
      <div className="px-4 pt-4 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <BackButton />
      </div>
      <section className="px-4 py-8 mx-auto max-w-[1400px] bg-white border-b border-gray-200 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-4xl font-bold text-gray-800">Hotels</h1>
        {destination || checkIn || checkOut || guests ? (
          <div className="mt-4 p-4 bg-sky-50 rounded-lg">
            <p className="text-sm font-semibold text-gray-700 mb-2">Search Results:</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              {destination && (
                <span className="flex items-center">
                  <span className="mr-1">📍</span>
                  {destination}
                </span>
              )}
              {checkIn && (
                <span className="flex items-center">
                  <span className="mr-1">📅</span>
                  Check-in: {new Date(checkIn).toLocaleDateString()}
                </span>
              )}
              {checkOut && (
                <span className="flex items-center">
                  <span className="mr-1">📅</span>
                  Check-out: {new Date(checkOut).toLocaleDateString()}
                </span>
              )}
              {guests && (
                <span className="flex items-center">
                  <span className="mr-1">👥</span>
                  {guests} {guests === "1" ? "Guest" : "Guests"}
                </span>
              )}
            </div>
          </div>
        ) : (
          <p className="text-gray-600">Comfortable stays for every budget</p>
        )}
      </section>
      <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </section>
      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

