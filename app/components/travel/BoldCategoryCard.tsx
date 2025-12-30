import Link from "next/link";

interface BoldCategoryCardProps {
  name: string;
  image: string;
  href: string;
  description?: string;
}

export default function BoldCategoryCard({
  name,
  image,
  href,
  description,
}: BoldCategoryCardProps) {
  return (
    <Link href={href}>
      <div className="group relative overflow-hidden aspect-square bg-gray-100 border-2 border-gray-900 hover:border-gray-700 transition-all">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="text-2xl font-black text-white mb-1 uppercase tracking-tight">{name}</h3>
          {description && (
            <p className="text-sm text-white/90 font-medium">{description}</p>
          )}
        </div>
      </div>
    </Link>
  );
}

