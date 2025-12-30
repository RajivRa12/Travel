import Link from "next/link";

interface TourCardProps {
  id: string;
  name: string;
  image: string;
  destination: string;
  price: string;
  duration: string;
  rating: string;
  reviews: number;
  category?: string;
  highlights?: string[];
  href: string;
}

export default function TourCard({
  name,
  image,
  destination,
  price,
  duration,
  rating,
  reviews,
  category,
  highlights,
  href,
}: TourCardProps) {
  return (
    <Link href={href}>
      <article className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {category && (
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-lg">
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{category}</span>
            </div>
          )}
          {rating && (
            <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-lg flex items-center gap-1 shadow-sm">
              <span className="text-yellow-400">★</span>
              <span className="text-sm font-semibold text-gray-900">{rating}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-3">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors min-h-[56px]">
              {name}
            </h3>
            <p className="text-sm text-gray-600 flex items-center mb-3">
              <svg className="w-4 h-4 mr-1.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {destination}
            </p>
          </div>

          {/* Highlights */}
          {highlights && highlights.length > 0 && (
            <div className="mb-4 space-y-1.5">
              {highlights.slice(0, 3).map((highlight, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="line-clamp-1">{highlight}</span>
                </div>
              ))}
            </div>
          )}

          {/* Duration and Reviews */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">{duration}</span>
              </div>
              {reviews > 0 && (
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span>{reviews} reviews</span>
                </div>
              )}
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">{price}</div>
              <div className="text-xs text-gray-500">per person</div>
            </div>
            <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              View Details
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
