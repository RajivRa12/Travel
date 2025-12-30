"use client";

import { use } from "react";
import GoaStyleHeader from "../../components/travel/GoaStyleHeader";
import MobileBottomNav from "../../components/travel/MobileBottomNav";
import BackButton from "../../components/travel/BackButton";
import StateCard from "../../components/travel/StateCard";
import CategoryCard from "../../components/travel/CategoryCard";
import Footer from "../../components/travel/Footer";

interface PageProps {
  params: Promise<{
    country: string;
  }>;
}

export default function CountryPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const countryName = resolvedParams.country.charAt(0).toUpperCase() + resolvedParams.country.slice(1);
  
  // Mock data - in real app, fetch from API
  const states = [
    {
      name: "Goa",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
      country: countryName,
      href: `/country/${resolvedParams.country}/goa`,
    },
    {
      name: "Kerala",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      country: countryName,
      href: `/country/${resolvedParams.country}/kerala`,
    },
    {
      name: "Rajasthan",
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
      country: countryName,
      href: `/country/${resolvedParams.country}/rajasthan`,
    },
    {
      name: "Himachal Pradesh",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
      country: countryName,
      href: `/country/${resolvedParams.country}/himachal-pradesh`,
    },
  ];

  const categories = [
    { name: "Places", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600", href: `/country/${resolvedParams.country}/places` },
    { name: "Activities", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600", href: `/country/${resolvedParams.country}/activities` },
    { name: "Events", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600", href: `/country/${resolvedParams.country}/events` },
    { name: "Rentals", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600", href: `/country/${resolvedParams.country}/rentals` },
    { name: "Food", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600", href: `/country/${resolvedParams.country}/food` },
    { name: "Hotels", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", href: `/country/${resolvedParams.country}/hotels` },
    { name: "Packages", image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600", href: `/country/${resolvedParams.country}/packages` },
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

      {/* Country Banner */}
      <section
        className="relative bg-center bg-cover h-96"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
        <div className="relative flex flex-col justify-center items-center h-full px-4 text-center text-white">
          <h1 className="mb-4 text-5xl font-bold md:text-6xl">{countryName}</h1>
          <p className="text-xl md:text-2xl">Discover amazing destinations</p>
        </div>
      </section>

      {/* States/Regions Section */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-gray-800 md:text-4xl">
          States & Regions
        </h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {states.map((state) => (
            <StateCard
              key={state.name}
              name={state.name}
              image={state.image}
              country={state.country}
              href={state.href}
            />
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="px-4 py-12 mx-auto max-w-[1400px] bg-white sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-center text-gray-800 md:text-4xl">
          Popular Categories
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

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
      <MobileBottomNav />
    </div>
  );
}

