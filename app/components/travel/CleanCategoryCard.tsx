import Link from "next/link";

interface CleanCategoryCardProps {
  name: string;
  image: string;
  href: string;
  description?: string;
}

export default function CleanCategoryCard({
  name,
  image,
  href,
  description,
}: CleanCategoryCardProps) {
  return (
    <Link href={href}>
      <div className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">{name}</h3>
          {description && (
            <p className="text-sm text-white/90 line-clamp-1">{description}</p>
          )}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-colors duration-300" />
      </div>
    </Link>
  );
}

