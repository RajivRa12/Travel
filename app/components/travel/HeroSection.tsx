"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface HeroSectionProps {
  onSearch?: () => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  const router = useRouter();
  const [searchDestination, setSearchDestination] = useState("");
  const [searchCheckIn, setSearchCheckIn] = useState("");
  const [searchCheckOut, setSearchCheckOut] = useState("");
  const [searchGuests, setSearchGuests] = useState("1");

  const handleSearch = () => {
    // Build query parameters
    const params = new URLSearchParams();
    
    if (searchCheckIn) {
      params.set("checkin", searchCheckIn);
    }
    if (searchCheckOut) {
      params.set("checkout", searchCheckOut);
    }
    if (searchGuests) {
      params.set("guests", searchGuests);
    }
    if (searchDestination) {
      params.set("destination", searchDestination);
    }

    const queryString = params.toString();
    const query = queryString ? `?${queryString}` : "";

    // If destination is provided, try to navigate to that location's hotels page
    if (searchDestination) {
      const destinationLower = searchDestination.toLowerCase().trim();
      
      // Check if it's a known country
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

    // Default: navigate to hotels page with search parameters
    router.push(`/hotels${query}`);
    
    if (onSearch) {
      onSearch();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="flex relative justify-center items-center bg-center bg-cover bg-[url('https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d')] h-[600px] max-sm:h-[500px]">
      <div className="absolute right-0 bottom-0 bg-sky-600 bg-opacity-60 left-[-2207px] top-[1199px]" />
      <div className="relative px-5 py-0 w-full text-center max-w-[900px] text-[white] z-[1]">
        <h1 className="mb-4 text-6xl font-bold max-sm:text-4xl">
          Explore the World
        </h1>
        <p className="mb-10 text-xl max-sm:text-base">
          Discover amazing destinations, experiences, and memories
        </p>
        <div className="p-8 rounded-2xl border border-solid backdrop-blur-[10px] bg-white bg-opacity-10 border-white border-opacity-20 shadow-[0_8px_32px_rgba(0,0,0,0.1)] max-sm:p-5">
          <div className="grid gap-4 items-end grid-cols-[2fr_1fr_1fr_1fr_auto] max-md:gap-3 max-md:grid-cols-[1fr]">
            <div>
              <label
                htmlFor="destination"
                className="mb-2 text-sm font-medium text-left"
              >
                Destination
              </label>
              <input
                id="destination"
                type="text"
                placeholder="Where to? (e.g., Goa, India, Thailand)"
                className="px-4 py-3.5 w-full text-base rounded-lg bg-[white] border-[none] text-zinc-800"
                value={searchDestination}
                onChange={(event) => setSearchDestination(event.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <div>
              <label
                htmlFor="checkin"
                className="mb-2 text-sm font-medium text-left"
              >
                Check-in
              </label>
              <input
                id="checkin"
                type="date"
                className="px-4 py-3.5 w-full text-base rounded-lg bg-[white] border-[none] text-zinc-800"
                value={searchCheckIn}
                onChange={(event) => setSearchCheckIn(event.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="checkout"
                className="mb-2 text-sm font-medium text-left"
              >
                Check-out
              </label>
              <input
                id="checkout"
                type="date"
                className="px-4 py-3.5 w-full text-base rounded-lg bg-[white] border-[none] text-zinc-800"
                value={searchCheckOut}
                onChange={(event) => setSearchCheckOut(event.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="guests"
                className="mb-2 text-sm font-medium text-left"
              >
                Guests
              </label>
              <select
                id="guests"
                className="px-4 py-3.5 w-full text-base rounded-lg cursor-pointer bg-[white] border-[none] text-zinc-800"
                value={searchGuests}
                onChange={(event) => setSearchGuests(event.target.value)}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5+">5+ Guests</option>
              </select>
            </div>
            <button
              type="button"
              className="px-8 py-3.5 text-base font-semibold whitespace-nowrap bg-sky-600 rounded-lg transition-all cursor-pointer border-[none] duration-[0.3s] ease-[ease] shadow-[0_4px_12px_rgba(0,102,204,0.3)] text-[white] hover:bg-sky-700"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
