import Link from "next/link";

interface BoldCardProps {
  id: string;
  name: string;
  image: string;
  location?: string;
  price?: string;
  rating?: string;
  description?: string;
  href: string;
}

export default function BoldCard({
  name,
  image,
  location,
  price,
  rating,
  description,
  href,
}: BoldCardProps) {
  return (
    <Link href={href}>
      <article className="group bg-white border-2 border-gray-900 overflow-hidden hover:shadow-2xl transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {rating && (
            <div className="absolute top-4 right-4 px-3 py-1.5 bg-white border-2 border-gray-900 flex items-center gap-1">
              <span className="text-xs font-bold text-gray-900">★</span>
              <span className="text-xs font-bold text-gray-900">{rating}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 border-t-2 border-gray-900">
          <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tight line-clamp-1">
            {name}
          </h3>
          {location && (
            <p className="text-sm text-gray-600 mb-3 font-medium">{location}</p>
          )}
          {description && (
            <p className="text-sm text-gray-700 mb-4 line-clamp-2">{description}</p>
          )}
          {price && (
            <div className="flex items-center justify-between pt-4 border-t-2 border-gray-900">
              <span className="text-2xl font-black text-gray-900">{price}</span>
              <span className="text-xs font-bold text-gray-900 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                View →
              </span>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

