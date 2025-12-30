import Link from "next/link";

interface GoaStyleCategoryCardProps {
  name: string;
  image: string;
  href: string;
  description?: string;
}

export default function GoaStyleCategoryCard({
  name,
  image,
  href,
  description,
}: GoaStyleCategoryCardProps) {
  return (
    <Link href={href}>
      <div className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <h3 className="text-xl font-bold text-white mb-1 drop-shadow-lg">{name}</h3>
          {description && (
            <p className="text-sm text-white/90 line-clamp-1">{description}</p>
          )}
        </div>

        {/* Hover effect */}
        <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-300" />
      </div>
    </Link>
  );
}

