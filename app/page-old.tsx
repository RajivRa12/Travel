"use client";

import Header from "./components/travel/Header";
import MobileBottomNav from "./components/travel/MobileBottomNav";
import HeroSection from "./components/travel/HeroSection";
import CategoryCard from "./components/travel/CategoryCard";
import CountryCard from "./components/travel/CountryCard";
import TabbedSection from "./components/travel/TabbedSection";
import Footer from "./components/travel/Footer";

export default function Home() {
  const categories = [
    { 
      name: "Places", 
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600", 
      href: "/places", 
      description: "Discover amazing destinations" 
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
      description: "Local festivals & events" 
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
      description: "Local cuisine & restaurants" 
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
      description: "Complete travel packages" 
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
      name: "Luxury Beach Resort",
      location: "Goa, India",
      price: "₹9,960/night",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      href: "/country/india/goa/hotels/1",
    },
    {
      name: "Mountain View Hotel",
      location: "Himachal Pradesh, India",
      price: "₹6,640/night",
      rating: "4.7",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      href: "/country/india/himachal-pradesh/hotels/2",
    },
    {
      name: "City Center Boutique",
      location: "Bangkok, Thailand",
      price: "₹7,885/night",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      href: "/country/thailand/bangkok/hotels/3",
    },
  ];

  const favoriteTours = [
    {
      title: "Golden Triangle Tour",
      duration: "7 Days",
      price: "₹74,617",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600",
      href: "/country/india/packages/1",
    },
    {
      title: "Beach Paradise",
      duration: "5 Days",
      price: "₹53,867",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      href: "/country/india/goa/packages/2",
    },
    {
      title: "Cultural Heritage",
      duration: "10 Days",
      price: "₹1,07,817",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600",
      href: "/country/india/packages/3",
    },
  ];

  const favoriteExperiences = [
    {
      title: "Sunset Cruise",
      location: "Goa, India",
      price: "₹4,067",
      duration: "3 hours",
      image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600",
      href: "/country/india/goa/activities/1",
    },
    {
      title: "Trekking Adventure",
      location: "Himalayas, India",
      price: "₹6,557",
      duration: "Full day",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      href: "/country/india/himachal-pradesh/activities/2",
    },
    {
      title: "Cooking Class",
      location: "Bangkok, Thailand",
      price: "₹2,905",
      duration: "4 hours",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600",
      href: "/country/thailand/bangkok/activities/3",
    },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <Header />
      
      <HeroSection />

      {/* Category Cards Section - Modern Grid */}
      <section className="px-4 py-16 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Everything</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing destinations, experiences, and create memories that last forever
          </p>
        </div>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              name={category.name}
              image={category.image}
              href={category.href}
              description={category.description}
            />
          ))}
        </div>
      </section>

      {/* Traveler's Favorite Choice - Tabbed Interface */}
      <section className="px-4 py-16 mx-auto max-w-[1400px] bg-gradient-to-b from-white to-gray-50 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Traveler's Favorites</h2>
          <p className="text-lg text-gray-600">Handpicked selections loved by travelers worldwide</p>
        </div>
        <TabbedSection 
          hotels={favoriteHotels}
          tours={favoriteTours}
          experiences={favoriteExperiences}
        />
      </section>

      {/* Exclusive Offers */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-center text-gray-800 md:text-4xl">
          Exclusive Offers
        </h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl h-64 cursor-pointer group">
            <div
              className="absolute inset-0 bg-center bg-cover transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sky-600/80 to-blue-600/80" />
            <div className="relative flex flex-col justify-center items-center h-full p-8 text-center text-white">
              <h3 className="mb-2 text-3xl font-bold">Summer Special</h3>
              <p className="mb-4 text-lg">Up to 40% off on beach destinations</p>
              <button className="px-6 py-3 text-base font-semibold bg-white rounded-lg text-sky-600 hover:bg-gray-100 transition-colors">
                Explore Now
              </button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl h-64 cursor-pointer group">
            <div
              className="absolute inset-0 bg-center bg-cover transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/80 to-teal-600/80" />
            <div className="relative flex flex-col justify-center items-center h-full p-8 text-center text-white">
              <h3 className="mb-2 text-3xl font-bold">Adventure Pack</h3>
              <p className="mb-4 text-lg">Book 2 activities, get 1 free</p>
              <button className="px-6 py-3 text-base font-semibold bg-white rounded-lg text-emerald-600 hover:bg-gray-100 transition-colors">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Country Highlights */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-center text-gray-800 md:text-4xl">
          Explore Countries
        </h2>
        <p className="mx-auto mb-12 text-lg text-center max-w-2xl text-gray-600">
          Discover amazing destinations across the globe
        </p>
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
