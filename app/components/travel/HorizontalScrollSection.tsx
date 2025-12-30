"use client";

import { useRef } from "react";
import Link from "next/link";

interface Item {
  id: string;
  name: string;
  image: string;
  location?: string;
  price?: string;
  rating?: string;
  description?: string;
  href: string;
}

interface HorizontalScrollSectionProps {
  title: string;
  subtitle?: string;
  items: Item[];
  renderCard: (item: Item) => React.ReactNode;
}

export default function HorizontalScrollSection({
  title,
  subtitle,
  items,
  renderCard,
}: HorizontalScrollSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      // Calculate scroll amount based on viewport
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth < 1024;
      const cardWidth = isMobile ? 280 : isTablet ? 360 : 400;
      const gap = 24;
      const scrollAmount = cardWidth + gap;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8 px-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h2>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
        <div className="hidden md:flex lg:hidden items-center space-x-2">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-200 transition-all"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-200 transition-all"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative">
        {/* Mobile/Tablet: Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="flex lg:hidden space-x-6 overflow-x-auto scrollbar-hide px-6 pb-4 snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {items.map((item) => (
            <div key={item.id} className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] snap-center">
              {renderCard(item)}
            </div>
          ))}
        </div>
        
        {/* Desktop: Grid Layout */}
        <div className="hidden lg:grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6 px-6">
          {items.map((item) => (
            <div key={item.id}>
              {renderCard(item)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

