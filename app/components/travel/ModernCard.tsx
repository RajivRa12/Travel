import Link from "next/link";

interface ModernCardProps {
  id: string;
  name: string;
  image: string;
  location?: string;
  price?: string;
  rating?: string;
  description?: string;
  href: string;
}

export default function ModernCard({
  name,
  image,
  location,
  price,
  rating,
  description,
  href,
}: ModernCardProps) {
  return (
    <Link href={href}>
      <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          {/* Rating Badge */}
          {rating && (
            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm flex items-center space-x-1">
              <span className="text-yellow-400">⭐</span>
              <span className="text-sm font-semibold text-gray-800">{rating}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="mb-3">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-purple-600 transition-colors">
              {name}
            </h3>
            {location && (
              <p className="text-sm text-gray-500 flex items-center">
                <span className="mr-1">📍</span>
                {location}
              </p>
            )}
          </div>

          {description && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">{description}</p>
          )}

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
            {price && (
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {price}
                </span>
              </div>
            )}
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              View Details →
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

