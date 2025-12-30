"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GoaStyleHero() {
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
    <section className="relative flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Discover Your Next Adventure
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Explore amazing destinations, book hotels, and create unforgettable memories
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
              <input
                type="text"
                placeholder="Where do you want to go?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchDestination}
                onChange={(e) => setSearchDestination(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
              <input
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchCheckIn}
                onChange={(e) => setSearchCheckIn(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
              <input
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchCheckOut}
                onChange={(e) => setSearchCheckOut(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
            <div className="md:flex md:items-end">
              <button
                onClick={handleSearch}
                className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-colors h-[46px]"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

