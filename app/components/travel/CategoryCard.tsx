import Link from "next/link";

interface CategoryCardProps {
  name: string;
  image: string;
  href: string;
  description?: string;
}

export default function CategoryCard({
  name,
  image,
  href,
  description,
}: CategoryCardProps) {
  return (
    <Link href={href}>
      <div className="group relative overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer h-full border border-gray-100 hover:border-sky-200">
        <div className="relative h-40 md:h-48 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transform group-hover:scale-125 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 transition-all duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-lg md:text-xl font-bold text-white mb-1 drop-shadow-lg">{name}</h3>
            {description && (
              <p className="text-xs md:text-sm text-white/90 line-clamp-1">{description}</p>
            )}
          </div>
        </div>
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
            <svg className="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

