import Link from "next/link";

interface ListCardProps {
  id: string;
  name: string;
  image: string;
  location?: string;
  price?: string;
  rating?: string;
  description?: string;
  href: string;
}

export default function ListCard({
  name,
  image,
  location,
  price,
  rating,
  description,
  href,
}: ListCardProps) {
  return (
    <Link href={href}>
      <article className="group flex gap-6 bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-blue-500 hover:shadow-lg transition-all">
        <img
          src={image}
          alt={name}
          className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-blue-600 transition-colors">
                {name}
              </h3>
              {location && (
                <p className="text-sm text-gray-500 mb-2 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {location}
                </p>
              )}
            </div>
            {rating && (
              <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-lg flex-shrink-0">
                <span className="text-yellow-400">★</span>
                <span className="text-sm font-semibold text-gray-900">{rating}</span>
              </div>
            )}
          </div>
          {description && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{description}</p>
          )}
          <div className="flex items-center justify-between">
            {price && (
              <span className="text-xl font-bold text-gray-900">{price}</span>
            )}
            <span className="text-sm text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              View Details →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

