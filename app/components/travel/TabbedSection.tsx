"use client";

import { useState } from "react";
import HotelCard from "./HotelCard";
import TourCard from "./TourCard";
import ActivityCard from "./ActivityCard";

interface TabbedSectionProps {
  hotels: any[];
  tours: any[];
  experiences: any[];
}

export default function TabbedSection({ hotels, tours, experiences }: TabbedSectionProps) {
  const [activeTab, setActiveTab] = useState("hotels");

  const tabs = [
    { id: "hotels", name: "Hotels", count: hotels.length },
    { id: "tours", name: "Tours", count: tours.length },
    { id: "experiences", name: "Experiences", count: experiences.length },
  ];

  return (
    <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
      {/* Tab Navigation */}
      <div className="flex items-center justify-center mb-8 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 text-base font-semibold relative transition-all ${
              activeTab === tab.id
                ? "text-sky-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.name}
            <span className="ml-2 text-sm font-normal text-gray-400">({tab.count})</span>
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600"></span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === "hotels" && (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
            {hotels.map((hotel, index) => (
              <HotelCard
                key={index}
                name={hotel.name}
                location={hotel.location}
                price={hotel.price}
                rating={hotel.rating}
                image={hotel.image}
                href={hotel.href}
              />
            ))}
          </div>
        )}

        {activeTab === "tours" && (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
            {tours.map((tour, index) => (
              <TourCard
                key={index}
                id={`tour-${index}`}
                name={tour.title || tour.name || "Tour"}
                destination={tour.destination || tour.location || "Destination"}
                duration={tour.duration || "N/A"}
                price={tour.price || "₹0"}
                rating={tour.rating || "0"}
                reviews={tour.reviews || 0}
                image={tour.image}
                href={tour.href}
                category={tour.category}
                highlights={tour.highlights}
              />
            ))}
          </div>
        )}

        {activeTab === "experiences" && (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 animate-fadeIn">
            {experiences.map((experience, index) => (
              <ActivityCard
                key={index}
                title={experience.title}
                location={experience.location}
                price={experience.price}
                duration={experience.duration}
                image={experience.image}
                href={experience.href}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

