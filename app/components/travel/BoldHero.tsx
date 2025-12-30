"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BoldHero() {
  const router = useRouter();
  const [searchDestination, setSearchDestination] = useState("");
  const [searchCheckIn, setSearchCheckIn] = useState("");
  const [searchCheckOut, setSearchCheckOut] = useState("");
  const [searchGuests, setSearchGuests] = useState("1");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchCheckIn) params.set("checkin", searchCheckIn);
    if (searchCheckOut) params.set("checkout", searchCheckOut);
    if (searchGuests) params.set("guests", searchGuests);
    if (searchDestination) params.set("destination", searchDestination);

    const query = params.toString() ? `?${params.toString()}` : "";

    if (searchDestination) {
      const destinationLower = searchDestination.toLowerCase().trim();
      const countries: { [key: string]: string } = {
        "india": "/country/india/hotels",
        "thailand": "/country/thailand/hotels",
        "japan": "/country/japan/hotels",
        "france": "/country/france/hotels",
        "goa": "/country/india/goa/hotels",
        "kerala": "/country/india/kerala/hotels",
        "rajasthan": "/country/india/rajasthan/hotels",
        "himachal pradesh": "/country/india/himachal-pradesh/hotels",
        "bangkok": "/country/thailand/bangkok/hotels",
        "paris": "/country/france/paris/hotels",
      };
      const matchedRoute = countries[destinationLower];
      if (matchedRoute) {
        router.push(`${matchedRoute}${query}`);
        return;
      }
    }
    router.push(`/hotels${query}`);
  };

  return (
    <section className="relative bg-gray-900 text-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            EXPLORE THE WORLD
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light">
            Discover destinations, book stays, and create unforgettable experiences
          </p>

          {/* Search Bar - Bold Style */}
          <div className="bg-white p-6 md:p-8 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Destination</label>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-gray-900 font-medium"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Check-in</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-gray-900 font-medium"
                  value={searchCheckIn}
                  onChange={(e) => setSearchCheckIn(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Check-out</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-gray-900 font-medium"
                  value={searchCheckOut}
                  onChange={(e) => setSearchCheckOut(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Guests</label>
                <select
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-gray-900 text-gray-900 font-medium"
                  value={searchGuests}
                  onChange={(e) => setSearchGuests(e.target.value)}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleSearch}
              className="w-full md:w-auto px-12 py-4 bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm uppercase tracking-wider transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

