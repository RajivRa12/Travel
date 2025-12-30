import Link from "next/link";

interface ListingCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
  location?: string;
  price?: string;
  rating?: string;
  href: string;
}

export default function ListingCard({
  name,
  image,
  description,
  category,
  location,
  price,
  rating,
  href,
}: ListingCardProps) {
  return (
    <Link href={href}>
      <article className="overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col">
        <div
          className="relative bg-center bg-cover h-48"
          style={{
            backgroundImage: `url('${image}')`,
          }}
        >
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 text-xs font-semibold text-white bg-sky-600 rounded-full">
              {category}
            </span>
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="mb-2 text-xl font-semibold text-gray-800 line-clamp-1">
            {name}
          </h3>
          {location && (
            <p className="mb-2 text-sm text-gray-500 flex items-center">
              <span className="mr-1">📍</span>
              {location}
            </p>
          )}
          <p className="mb-4 text-sm text-gray-600 line-clamp-2 flex-1">
            {description}
          </p>
          <div className="flex justify-between items-center mt-auto">
            {price && (
              <span className="text-lg font-bold text-sky-600">{price}</span>
            )}
            {rating && (
              <span className="text-sm text-gray-500 flex items-center">
                ⭐ {rating}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

