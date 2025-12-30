import Link from "next/link";

interface CleanCardProps {
  id: string;
  name: string;
  image: string;
  location?: string;
  price?: string;
  rating?: string;
  description?: string;
  href: string;
}

export default function CleanCard({
  name,
  image,
  location,
  price,
  rating,
  description,
  href,
}: CleanCardProps) {
  return (
    <Link href={href}>
      <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {rating && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm flex items-center gap-1 shadow-sm">
              <svg className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
              <span className="text-xs font-semibold text-gray-900">{rating}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="mb-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1 group-hover:text-cyan-600 transition-colors">
              {name}
            </h3>
            {location && (
              <p className="text-sm text-gray-500 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {location}
              </p>
            )}
          </div>

          {description && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{description}</p>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            {price && (
              <div>
                <span className="text-xl font-bold text-gray-900">{price}</span>
              </div>
            )}
            <div className="flex items-center text-sm text-cyan-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              View
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

