import Link from "next/link";

interface ExclusiveOfferCardProps {
  id: string;
  title: string;
  image: string;
  badge: {
    text: string;
    color: "red" | "green" | "blue" | "orange";
  };
  description: string;
  price: string;
  buttonText: string;
  href: string;
}

export default function ExclusiveOfferCard({
  title,
  image,
  badge,
  description,
  price,
  buttonText,
  href,
}: ExclusiveOfferCardProps) {
  const badgeColors = {
    red: "bg-red-600 text-white",
    green: "bg-green-600 text-white",
    blue: "bg-blue-600 text-white",
    orange: "bg-orange-600 text-white",
  };

  return (
    <Link href={href} className="block group">
      <div className="relative overflow-hidden rounded-2xl h-[400px] cursor-pointer shadow-xl border-2 border-white transform hover:scale-[1.01] transition-all duration-300">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage: `url('${image}')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/80" />
        </div>

        {/* Animated Badge - Top Left */}
        <div className={`absolute top-4 left-4 px-4 py-2 ${badgeColors[badge.color]} text-sm font-black rounded-lg shadow-lg z-10 transform rotate-[-2deg]`}>
          <span className="text-base">🔥</span> {badge.text}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl" />

        {/* Content - Bottom */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
          {/* Title */}
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3 drop-shadow-lg leading-tight">
            {title}
          </h3>
          
          {/* Description */}
          <p className="text-base md:text-lg text-white/90 mb-4 max-w-lg drop-shadow-md">
            {description}
          </p>

          {/* Price and CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs text-yellow-300 font-bold mb-1 uppercase tracking-wider">Special Price</div>
              <div className="text-3xl md:text-4xl font-black text-white drop-shadow-lg">
                {price}
              </div>
              <div className="text-xs text-white/70 mt-1 line-through">₹1,49,234</div>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold text-base rounded-lg hover:from-yellow-300 hover:to-orange-400 transition-all shadow-lg transform hover:scale-105 border-2 border-white">
              {buttonText} →
            </button>
          </div>

          {/* Urgency Text */}
          <div className="mt-3 text-yellow-300 text-xs font-bold">
            ⚡ Limited Time Offer
          </div>
        </div>

        {/* Corner Ribbon Effect */}
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-transparent border-r-yellow-400 opacity-70" />
      </div>
    </Link>
  );
}

