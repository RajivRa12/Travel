import Link from "next/link";

interface ModernCategoryCardProps {
  name: string;
  image: string;
  href: string;
  description?: string;
  gradient?: string;
}

export default function ModernCategoryCard({
  name,
  image,
  href,
  description,
  gradient = "from-purple-500 to-pink-500",
}: ModernCategoryCardProps) {
  return (
    <Link href={href}>
      <div className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer">
        <div className="absolute inset-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-80 group-hover:opacity-90 transition-opacity`} />
        </div>
        
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <div className="transform group-hover:translate-y-0 translate-y-2 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">{name}</h3>
            {description && (
              <p className="text-white/90 text-sm line-clamp-2">{description}</p>
            )}
          </div>
        </div>

        {/* Decorative element */}
        <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

