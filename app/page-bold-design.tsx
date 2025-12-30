"use client";

import BoldHeader from "./components/travel/BoldHeader";
import MobileBottomNav from "./components/travel/MobileBottomNav";
import BoldHero from "./components/travel/BoldHero";
import BoldCategoryCard from "./components/travel/BoldCategoryCard";
import CountryCard from "./components/travel/CountryCard";
import BoldCard from "./components/travel/BoldCard";
import Footer from "./components/travel/Footer";

export default function Home() {
  const categories = [
    { name: "Places", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600", href: "/places", description: "Discover destinations" },
    { name: "Activities", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", href: "/activities", description: "Exciting experiences" },
    { name: "Events", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600", href: "/events", description: "Festivals & events" },
    { name: "Rentals", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600", href: "/rentals", description: "Cabs, cars & bikes" },
    { name: "Food", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600", href: "/food", description: "Local cuisine" },
    { name: "Hotels", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", href: "/hotels", description: "Comfortable stays" },
    { name: "Packages", image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", href: "/packages", description: "Travel packages" },
  ];

  const countries = [
    { name: "India", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", statesCount: 28, href: "/country/india" },
    { name: "Thailand", image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800", statesCount: 77, href: "/country/thailand" },
    { name: "Japan", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800", statesCount: 47, href: "/country/japan" },
    { name: "France", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800", statesCount: 18, href: "/country/france" },
  ];

  const featuredHotels = [
    { id: "1", name: "Luxury Beach Resort", location: "Goa, India", price: "₹9,960/night", rating: "4.9", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", description: "Stunning beachfront property with modern amenities", href: "/country/india/goa/hotels/1" },
    { id: "2", name: "Mountain View Hotel", location: "Himachal Pradesh, India", price: "₹6,640/night", rating: "4.7", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600", description: "Peaceful retreat with breathtaking mountain views", href: "/country/india/himachal-pradesh/hotels/2" },
    { id: "3", name: "City Center Boutique", location: "Bangkok, Thailand", price: "₹7,885/night", rating: "4.8", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600", description: "Charming boutique hotel in the heart of the city", href: "/country/thailand/bangkok/hotels/3" },
    { id: "4", name: "Riverside Retreat", location: "Goa, India", price: "₹9,130/night", rating: "4.6", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600", description: "Serene location by the river with beautiful gardens", href: "/country/india/goa/hotels/4" },
  ];

  const featuredTours = [
    { id: "1", name: "Golden Triangle Tour", location: "India", price: "₹74,617", rating: "4.9", image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", description: "7-day tour covering Delhi, Agra, and Jaipur", href: "/country/india/packages/1" },
    { id: "2", name: "Beach Paradise", location: "Goa, India", price: "₹53,867", rating: "4.8", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600", description: "5-day beach vacation package", href: "/country/india/goa/packages/2" },
    { id: "3", name: "Cultural Heritage", location: "India", price: "₹1,07,817", rating: "4.9", image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600", description: "10-day cultural exploration tour", href: "/country/india/packages/3" },
  ];

  const featuredActivities = [
    { id: "1", name: "Sunset Cruise", location: "Goa, India", price: "₹4,067", rating: "4.8", image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600", description: "Experience breathtaking sunsets on a luxury cruise", href: "/country/india/goa/activities/1" },
    { id: "2", name: "Trekking Adventure", location: "Himalayas, India", price: "₹6,557", rating: "4.9", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", description: "Adventure trekking in the majestic Himalayas", href: "/country/india/himachal-pradesh/activities/2" },
    { id: "3", name: "Cooking Class", location: "Bangkok, Thailand", price: "₹2,905", rating: "4.7", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600", description: "Learn authentic Thai cuisine from expert chefs", href: "/country/thailand/bangkok/activities/3" },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <BoldHeader />
      
      {/* Hero Section */}
      <BoldHero />

      {/* Categories Section */}
      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 uppercase tracking-tight">Browse Categories</h2>
          <p className="text-lg text-gray-600 font-medium">Explore everything we have to offer</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {categories.map((category) => (
            <BoldCategoryCard key={category.name} {...category} />
          ))}
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8 bg-gray-50">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 uppercase tracking-tight">Featured Hotels</h2>
          <p className="text-lg text-gray-600 font-medium">Top-rated accommodations for your stay</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredHotels.map((hotel) => (
            <BoldCard key={hotel.id} {...hotel} />
          ))}
        </div>
      </section>

      {/* Featured Tours */}
      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 uppercase tracking-tight">Popular Tours</h2>
          <p className="text-lg text-gray-600 font-medium">Curated experiences for unforgettable journeys</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTours.map((tour) => (
            <BoldCard key={tour.id} {...tour} />
          ))}
        </div>
      </section>

      {/* Featured Activities */}
      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8 bg-gray-50">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 uppercase tracking-tight">Top Activities</h2>
          <p className="text-lg text-gray-600 font-medium">Create memories that last a lifetime</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredActivities.map((activity) => (
            <BoldCard key={activity.id} {...activity} />
          ))}
        </div>
      </section>

      {/* Countries Section */}
      <section className="px-4 py-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-3 uppercase tracking-tight">Explore Countries</h2>
          <p className="text-lg text-gray-600 font-medium">Discover amazing destinations across the globe</p>
        </div>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {countries.map((country) => (
            <CountryCard key={country.name} {...country} />
          ))}
        </div>
      </section>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

