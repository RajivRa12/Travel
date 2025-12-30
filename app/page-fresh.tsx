"use client";

import CleanHeader from "./components/travel/CleanHeader";
import MobileBottomNav from "./components/travel/MobileBottomNav";
import HeroSection from "./components/travel/HeroSection";
import CleanCategoryCard from "./components/travel/CleanCategoryCard";
import CountryCard from "./components/travel/CountryCard";
import CleanCard from "./components/travel/CleanCard";
import Footer from "./components/travel/Footer";

export default function Home() {
  const categories = [
    { 
      name: "Places", 
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600", 
      href: "/places", 
      description: "Discover destinations" 
    },
    { 
      name: "Activities", 
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", 
      href: "/activities", 
      description: "Exciting experiences" 
    },
    { 
      name: "Events", 
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600", 
      href: "/events", 
      description: "Festivals & events" 
    },
    { 
      name: "Rentals", 
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600", 
      href: "/rentals", 
      description: "Cabs, cars & bikes" 
    },
    { 
      name: "Food", 
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600", 
      href: "/food", 
      description: "Local cuisine" 
    },
    { 
      name: "Hotels", 
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", 
      href: "/hotels", 
      description: "Comfortable stays" 
    },
    { 
      name: "Packages", 
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", 
      href: "/packages", 
      description: "Travel packages" 
    },
  ];

  const countries = [
    {
      name: "India",
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
      statesCount: 28,
      href: "/country/india",
    },
    {
      name: "Thailand",
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800",
      statesCount: 77,
      href: "/country/thailand",
    },
    {
      name: "Japan",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
      statesCount: 47,
      href: "/country/japan",
    },
    {
      name: "France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
      statesCount: 18,
      href: "/country/france",
    },
  ];

  const favoriteHotels = [
    {
      id: "1",
      name: "Luxury Beach Resort",
      location: "Goa, India",
      price: "₹9,960/night",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Stunning beachfront property with modern amenities",
      href: "/country/india/goa/hotels/1",
    },
    {
      id: "2",
      name: "Mountain View Hotel",
      location: "Himachal Pradesh, India",
      price: "₹6,640/night",
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      description: "Peaceful retreat with breathtaking mountain views",
      href: "/country/india/himachal-pradesh/hotels/2",
    },
    {
      id: "3",
      name: "City Center Boutique",
      location: "Bangkok, Thailand",
      price: "₹7,885/night",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Charming boutique hotel in the heart of the city",
      href: "/country/thailand/bangkok/hotels/3",
    },
  ];

  const favoriteTours = [
    {
      id: "1",
      name: "Golden Triangle Tour",
      location: "India",
      price: "₹74,617",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600",
      description: "7-day tour covering Delhi, Agra, and Jaipur",
      href: "/country/india/packages/1",
    },
    {
      id: "2",
      name: "Beach Paradise",
      location: "Goa, India",
      price: "₹53,867",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      description: "5-day beach vacation package",
      href: "/country/india/goa/packages/2",
    },
    {
      id: "3",
      name: "Cultural Heritage",
      location: "India",
      price: "₹1,07,817",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600",
      description: "10-day cultural exploration tour",
      href: "/country/india/packages/3",
    },
  ];

  const favoriteExperiences = [
    {
      id: "1",
      name: "Sunset Cruise",
      location: "Goa, India",
      price: "₹4,067",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600",
      description: "Experience breathtaking sunsets on a luxury cruise",
      href: "/country/india/goa/activities/1",
    },
    {
      id: "2",
      name: "Trekking Adventure",
      location: "Himalayas, India",
      price: "₹6,557",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      description: "Adventure trekking in the majestic Himalayas",
      href: "/country/india/himachal-pradesh/activities/2",
    },
    {
      id: "3",
      name: "Cooking Class",
      location: "Bangkok, Thailand",
      price: "₹2,905",
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600",
      description: "Learn authentic Thai cuisine from expert chefs",
      href: "/country/thailand/bangkok/activities/3",
    },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <CleanHeader />
      
      {/* Hero Section */}
      <div className="mb-16">
        <HeroSection />
      </div>

      {/* Categories - Clean Grid */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Explore Everything
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing destinations, experiences, and create memories
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {categories.map((category) => (
            <CleanCategoryCard
              key={category.name}
              name={category.name}
              image={category.image}
              href={category.href}
              description={category.description}
            />
          ))}
        </div>
      </section>

      {/* Hotels Section */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8 bg-white">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Top Hotels</h2>
          <p className="text-gray-600">Luxury stays for every traveler</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteHotels.map((hotel) => (
            <CleanCard
              key={hotel.id}
              id={hotel.id}
              name={hotel.name}
              image={hotel.image}
              location={hotel.location}
              price={hotel.price}
              rating={hotel.rating}
              description={hotel.description}
              href={hotel.href}
            />
          ))}
        </div>
      </section>

      {/* Tours Section */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Popular Tours</h2>
          <p className="text-gray-600">Curated experiences for unforgettable journeys</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteTours.map((tour) => (
            <CleanCard
              key={tour.id}
              id={tour.id}
              name={tour.name}
              image={tour.image}
              location={tour.location}
              price={tour.price}
              rating={tour.rating}
              description={tour.description}
              href={tour.href}
            />
          ))}
        </div>
      </section>

      {/* Experiences Section */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8 bg-white">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Unique Experiences</h2>
          <p className="text-gray-600">Create memories that last a lifetime</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteExperiences.map((experience) => (
            <CleanCard
              key={experience.id}
              id={experience.id}
              name={experience.name}
              image={experience.image}
              location={experience.location}
              price={experience.price}
              rating={experience.rating}
              description={experience.description}
              href={experience.href}
            />
          ))}
        </div>
      </section>

      {/* Countries Section */}
      <section className="px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Explore Countries
          </h2>
          <p className="text-gray-600">Discover amazing destinations across the globe</p>
        </div>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((country) => (
            <CountryCard
              key={country.name}
              name={country.name}
              image={country.image}
              statesCount={country.statesCount}
              href={country.href}
            />
          ))}
        </div>
      </section>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

