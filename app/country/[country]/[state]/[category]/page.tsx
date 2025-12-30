"use client";

import { useState, use } from "react";
import { useSearchParams } from "next/navigation";
import GoaStyleHeader from "../../../../components/travel/GoaStyleHeader";
import MobileBottomNav from "../../../../components/travel/MobileBottomNav";
import BackButton from "../../../../components/travel/BackButton";
import ListingCard from "../../../../components/travel/ListingCard";
import Footer from "../../../../components/travel/Footer";

interface PageProps {
  params: Promise<{
    country: string;
    state: string;
    category: string;
  }>;
}

export default function CategoryListingPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const searchParams = useSearchParams();
  const categoryName = resolvedParams.category.charAt(0).toUpperCase() + resolvedParams.category.slice(1);
  const stateName = resolvedParams.state
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const checkIn = searchParams.get("checkin");
  const checkOut = searchParams.get("checkout");
  const guests = searchParams.get("guests");

  const [sortBy, setSortBy] = useState("popular");
  const [filterPrice, setFilterPrice] = useState("all");

  // Check if category is rentals
  const isRentals = resolvedParams.category.toLowerCase() === "rentals";

  // Mock listings data - different for rentals vs other categories
  const listings = isRentals ? [
    {
      id: "1",
      name: "Economy Car Rental",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
      description: "Reliable economy car for city and highway travel",
      category: categoryName,
      location: `${stateName}`,
      price: "₹1,500/day",
      rating: "4.8",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/1`,
    },
    {
      id: "2",
      name: "Premium SUV Rental",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600",
      description: "Comfortable SUV perfect for family trips and long drives",
      category: categoryName,
      location: `${stateName}`,
      price: "₹3,500/day",
      rating: "4.9",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/2`,
    },
    {
      id: "3",
      name: "Motorcycle Rental",
      image: "https://images.unsplash.com/photo-1558980664-1db506751c6c?w=600",
      description: "Scooter and motorcycle rentals for exploring the city",
      category: categoryName,
      location: `${stateName}`,
      price: "₹500/day",
      rating: "4.7",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/3`,
    },
    {
      id: "4",
      name: "Taxi/Cab Service",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600",
      description: "Professional cab service with experienced drivers",
      category: categoryName,
      location: `${stateName}`,
      price: "₹15/km",
      rating: "4.8",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/4`,
    },
    {
      id: "5",
      name: "Luxury Car Rental",
      image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600",
      description: "Premium luxury cars for special occasions",
      category: categoryName,
      location: `${stateName}`,
      price: "₹8,000/day",
      rating: "4.9",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/5`,
    },
    {
      id: "6",
      name: "Bike Rental",
      image: "https://images.unsplash.com/photo-1558980663-3685c1d673c4?w=600",
      description: "Bicycle rentals for eco-friendly city exploration",
      category: categoryName,
      location: `${stateName}`,
      price: "₹200/day",
      rating: "4.6",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/6`,
    },
  ] : [
    {
      id: "1",
      name: "Luxury Beach Resort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Stunning beachfront property with modern amenities and world-class service",
      category: categoryName,
      location: `${stateName}`,
      price: "₹9,960/night",
      rating: "4.9",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/1`,
    },
    {
      id: "2",
      name: "Mountain View Hotel",
      image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600",
      description: "Peaceful retreat with breathtaking mountain views",
      category: categoryName,
      location: `${stateName}`,
      price: "₹6,640/night",
      rating: "4.7",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/2`,
    },
    {
      id: "3",
      name: "City Center Boutique",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Charming boutique hotel in the heart of the city",
      category: categoryName,
      location: `${stateName}`,
      price: "₹7,885/night",
      rating: "4.8",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/3`,
    },
    {
      id: "4",
      name: "Riverside Retreat",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
      description: "Serene location by the river with beautiful gardens",
      category: categoryName,
      location: `${stateName}`,
      price: "₹9,130/night",
      rating: "4.6",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/4`,
    },
    {
      id: "5",
      name: "Heritage Palace Hotel",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600",
      description: "Experience royal luxury in this restored heritage property",
      category: categoryName,
      location: `${stateName}`,
      price: "₹12,450/night",
      rating: "4.9",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/5`,
    },
    {
      id: "6",
      name: "Eco-Friendly Lodge",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600",
      description: "Sustainable accommodation surrounded by nature",
      category: categoryName,
      location: `${stateName}`,
      price: "₹5,810/night",
      rating: "4.5",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/${resolvedParams.category}/6`,
    },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      <GoaStyleHeader />

      {/* Back Button */}
      <div className="px-4 pt-4 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <BackButton />
      </div>

      {/* Page Header */}
      <section className="px-4 py-8 mx-auto max-w-[1400px] bg-white border-b border-gray-200 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-gray-800 md:text-4xl">
              {categoryName} in {stateName}
            </h1>
            <p className="text-gray-600">{listings.length} listings found</p>
            {(checkIn || checkOut || guests) && (
              <div className="mt-4 p-3 bg-sky-50 rounded-lg">
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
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
            )}
          </div>
        </div>
      </section>

      {/* Filters and Sort */}
      <section className="px-4 py-6 mx-auto max-w-[1400px] bg-gray-100 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center text-sm font-medium text-gray-700">
              Sort by:
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="ml-2 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="popular">Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </label>
            <label className="flex items-center text-sm font-medium text-gray-700">
              Price:
              <select
                value={filterPrice}
                onChange={(e) => setFilterPrice(e.target.value)}
                className="ml-2 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="all">All</option>
                <option value="budget">Budget ($0-$50)</option>
                <option value="mid">Mid-range ($50-$100)</option>
                <option value="luxury">Luxury ($100+)</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              id={listing.id}
              name={listing.name}
              image={listing.image}
              description={listing.description}
              category={listing.category}
              location={listing.location}
              price={listing.price}
              rating={listing.rating}
              href={listing.href}
            />
          ))}
        </div>
      </section>

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

