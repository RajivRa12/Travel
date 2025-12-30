"use client";

import { use } from "react";
import GoaStyleHeader from "../../../components/travel/GoaStyleHeader";
import MobileBottomNav from "../../../components/travel/MobileBottomNav";
import BackButton from "../../../components/travel/BackButton";
import CategoryCard from "../../../components/travel/CategoryCard";
import ListingCard from "../../../components/travel/ListingCard";
import Footer from "../../../components/travel/Footer";

interface PageProps {
  params: Promise<{
    country: string;
    state: string;
  }>;
}

export default function StatePage({ params }: PageProps) {
  const resolvedParams = use(params);
  const stateName = resolvedParams.state
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const countryName = resolvedParams.country.charAt(0).toUpperCase() + resolvedParams.country.slice(1);

  const categories = [
    { name: "Places", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/places` },
    { name: "Activities", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/activities` },
    { name: "Events", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/events` },
    { name: "Rentals", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/rentals` },
    { name: "Food", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/food` },
    { name: "Hotels", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/hotels` },
    { name: "Packages", image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", href: `/country/${resolvedParams.country}/${resolvedParams.state}/packages` },
  ];

  const popularListings = [
    {
      id: "1",
      name: "Beautiful Beach Resort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
      description: "Stunning beachfront property with modern amenities",
      category: "Hotels",
      location: `${stateName}, ${countryName}`,
      price: "₹9,960/night",
      rating: "4.9",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/hotels/1`,
    },
    {
      id: "2",
      name: "Mountain Trekking Adventure",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
      description: "Experience the thrill of mountain trekking",
      category: "Activities",
      location: `${stateName}, ${countryName}`,
      price: "₹6,557",
      rating: "4.8",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/activities/2`,
    },
    {
      id: "3",
      name: "Local Food Tour",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600",
      description: "Taste authentic local cuisine",
      category: "Food",
      location: `${stateName}, ${countryName}`,
      price: "₹2,905",
      rating: "4.7",
      href: `/country/${resolvedParams.country}/${resolvedParams.state}/food/3`,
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

      {/* State Banner */}
      <section
        className="relative bg-center bg-cover h-80"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
        <div className="relative flex flex-col justify-center items-center h-full px-4 text-center text-white">
          <h1 className="mb-2 text-4xl font-bold md:text-5xl">{stateName}</h1>
          <p className="text-lg md:text-xl">{countryName}</p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-800 md:text-4xl">
          Explore Categories
        </h2>
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              name={category.name}
              image={category.image}
              href={category.href}
            />
          ))}
        </div>
      </section>

      {/* Popular Listings Preview */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] bg-white sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-800 md:text-4xl">
          Popular in {stateName}
        </h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {popularListings.map((listing) => (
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

