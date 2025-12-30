"use client";
import HeroSection from "./HeroSection";
import DestinationCard from "./DestinationCard";
import FilterSidebar from "./FilterSidebar";
import TourCard from "./TourCard";
import HotelCard from "./HotelCard";
import FoodCard from "./FoodCard";
import ActivityCard from "./ActivityCard";
import BlogCard from "./BlogCard";
import TestimonialSection from "./TestimonialSection";
import Footer from "./Footer";

export default function TravelWebsite() {
  const destinations = [
    {
      name: "Paris, France",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
      tours: "245 Tours",
    },
    {
      name: "Tokyo, Japan",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
      tours: "189 Tours",
    },
    {
      name: "New York, USA",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
      tours: "312 Tours",
    },
    {
      name: "Dubai, UAE",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
      tours: "156 Tours",
    },
  ];

  const tours = [
    {
      title: "European Adventure",
      duration: "10 Days",
      price: "$2,499",
      rating: "4.9",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      title: "Asian Heritage Tour",
      duration: "12 Days",
      price: "$1,899",
      rating: "4.8",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      title: "American Exploration",
      duration: "8 Days",
      price: "$3,299",
      rating: "4.7",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
  ];

  const hotels = [
    {
      name: "Luxury Resort & Spa",
      location: "Maldives",
      price: "$450/night",
      rating: "5.0",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      name: "Boutique City Hotel",
      location: "Paris",
      price: "$220/night",
      rating: "4.8",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      name: "Beachfront Villa",
      location: "Bali",
      price: "$180/night",
      rating: "4.9",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      name: "Mountain Chalet",
      location: "Swiss Alps",
      price: "$320/night",
      rating: "4.7",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
  ];

  const foods = [
    {
      name: "Italian Pasta",
      location: "Rome",
      type: "Traditional",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      name: "Sushi Experience",
      location: "Tokyo",
      type: "Fine Dining",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      name: "Street Tacos",
      location: "Mexico City",
      type: "Street Food",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      name: "Thai Curry",
      location: "Bangkok",
      type: "Local Favorite",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
  ];

  const activities = [
    {
      title: "Scuba Diving Adventure",
      location: "Great Barrier Reef",
      price: "$199",
      duration: "4 hours",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      title: "Hot Air Balloon Ride",
      location: "Cappadocia",
      price: "$149",
      duration: "2 hours",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      title: "Safari Experience",
      location: "Serengeti",
      price: "$299",
      duration: "Full day",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
  ];

  const blogPosts = [
    {
      title: "Top 10 Hidden Gems in Europe",
      category: "Guides",
      date: "Mar 15, 2024",
      readTime: "8 min read",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      title: "Solo Travel Safety Tips",
      category: "Tips",
      date: "Mar 12, 2024",
      readTime: "5 min read",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
    {
      title: "Best Beaches in Southeast Asia",
      category: "Destinations",
      date: "Mar 10, 2024",
      readTime: "6 min read",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fpwgjf0RoYWbdnJSbpBAjXNRMe9F2%2Ffb27a7c790324294af8be1c35fe30f4d",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      text: "This was the trip of a lifetime! Everything was perfectly organized, and the tour guide was incredibly knowledgeable. I can't wait to book my next adventure!",
      rating: 5,
      avatar: "SJ",
    },
    {
      name: "Michael Chen",
      location: "Singapore",
      text: "Outstanding service from start to finish. The hotel recommendations were spot on, and the local food tours were absolutely amazing. Highly recommend!",
      rating: 5,
      avatar: "MC",
    },
    {
      name: "Emma Rodriguez",
      location: "Barcelona, Spain",
      text: "I've traveled with many agencies, but this one stands out. Personal attention, great prices, and unforgettable experiences. Thank you!",
      rating: 5,
      avatar: "ER",
    },
  ];

  const quickLinks = ["Destinations", "Tours", "Hotels", "Activities", "About Us"];
  const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service", "FAQ"];

  return (
    <div className="leading-relaxed text-zinc-800">
      <HeroSection />

      <section className="px-5 py-20 mx-auto my-0 max-w-[1200px] max-sm:px-5 max-sm:py-10">
        <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
          Popular Destinations
        </h2>
        <p className="mx-auto mt-0 mb-12 text-lg text-center max-w-[600px] text-stone-500">
          Explore the most sought-after destinations around the globe
        </p>
        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={index}
              name={destination.name}
              image={destination.image}
              tours={destination.tours}
            />
          ))}
        </div>
      </section>

      <section className="px-5 py-20 bg-gray-50 max-sm:px-5 max-sm:py-10">
        <div className="mx-auto my-0 max-w-[1200px]">
          <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
            Top Tour Packages
          </h2>
          <p className="mx-auto mt-0 mb-12 text-lg text-center max-w-[600px] text-stone-500">
            Handpicked tours for unforgettable adventures
          </p>
          <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
            {tours.map((tour, index) => (
              <TourCard
                key={index}
                id={`tour-${index}`}
                name={tour.title}
                destination="Destination"
                duration={tour.duration}
                price={tour.price}
                rating={tour.rating}
                reviews={0}
                image={tour.image}
                href="#"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 mx-auto my-0 max-w-[1200px] max-sm:px-5 max-sm:py-10">
        <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
          Hotels & Rentals
        </h2>
        <p className="mx-auto mt-0 mb-12 text-lg text-center max-w-[600px] text-stone-500">
          Comfortable stays for every budget
        </p>
        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {hotels.map((hotel, index) => (
            <HotelCard
              key={index}
              name={hotel.name}
              location={hotel.location}
              price={hotel.price}
              rating={hotel.rating}
              image={hotel.image}
            />
          ))}
        </div>
      </section>

      <section className="px-5 py-20 bg-gray-50 max-sm:px-5 max-sm:py-10">
        <div className="mx-auto my-0 max-w-[1200px]">
          <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
            Food & Local Cuisine
          </h2>
          <p className="mx-auto mt-0 mb-12 text-lg text-center max-w-[600px] text-stone-500">
            Taste the authentic flavors of the world
          </p>
          <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
            {foods.map((food, index) => (
              <FoodCard
                key={index}
                name={food.name}
                location={food.location}
                type={food.type}
                image={food.image}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 mx-auto my-0 max-w-[1200px] max-sm:px-5 max-sm:py-10">
        <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
          Activities & Experiences
        </h2>
        <p className="mx-auto mt-0 mb-12 text-lg text-center max-w-[600px] text-stone-500">
          Create memories that last a lifetime
        </p>
        <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
          {activities.map((activity, index) => (
            <ActivityCard
              key={index}
              title={activity.title}
              location={activity.location}
              price={activity.price}
              duration={activity.duration}
              image={activity.image}
            />
          ))}
        </div>
      </section>

      <section className="px-5 py-20 bg-gray-50 max-sm:px-5 max-sm:py-10">
        <div className="mx-auto my-0 max-w-[1200px]">
          <h2 className="mb-4 text-5xl font-bold text-center text-sky-600 max-sm:text-3xl">
            Travel Guides & Blog
          </h2>
          <p className="mx-auto mt-0 mb-12 text-lg text-center max-w-[600px] text-stone-500">
            Expert tips and inspiring stories from around the world
          </p>
          <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
            {blogPosts.map((post, index) => (
              <BlogCard
                key={index}
                title={post.title}
                category={post.category}
                date={post.date}
                readTime={post.readTime}
                image={post.image}
              />
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection testimonials={testimonials} />

      <Footer quickLinks={quickLinks} supportLinks={supportLinks} />
    </div>
  );
}
