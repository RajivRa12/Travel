import Link from "next/link";

interface HotelCardProps {
  name: string;
  location: string;
  price: string;
  rating: string;
  image: string;
  href?: string;
}

export default function HotelCard({ name, location, price, rating, image, href = "#" }: HotelCardProps) {
  return (
    <Link href={href}>
      <article className="overflow-hidden rounded-2xl cursor-pointer bg-[white] shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:shadow-xl transition-shadow">
      <div
        className="bg-center bg-cover h-[200px]"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      />
      <div className="p-5">
        <h3 className="mb-2 text-xl font-semibold text-zinc-800">{name}</h3>
        <p className="mb-3 text-sm text-stone-500">📍 {location}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-sky-600">{price}</span>
          <span className="text-sm text-stone-500">⭐ {rating}</span>
        </div>
      </div>
    </article>
    </Link>
  );
}
