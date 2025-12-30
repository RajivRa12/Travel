import Link from "next/link";

interface ActivityCardProps {
  title: string;
  location: string;
  price: string;
  duration: string;
  image: string;
  href?: string;
  onBook?: () => void;
}

export default function ActivityCard({ title, location, price, duration, image, href = "#", onBook }: ActivityCardProps) {
  return (
    <Link href={href}>
      <article className="overflow-hidden rounded-2xl bg-[white] shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:shadow-xl transition-shadow cursor-pointer">
      <div
        className="h-60 bg-center bg-cover"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      />
      <div className="p-6">
        <h3 className="mb-2 text-2xl font-semibold text-zinc-800">{title}</h3>
        <p className="mb-3 text-sm text-stone-500">📍 {location}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-stone-500">⏱️ {duration}</span>
          <span className="text-2xl font-bold text-sky-600">{price}</span>
        </div>
        <button
            className="p-3 w-full text-sm font-semibold bg-sky-600 rounded-lg cursor-pointer border-[none] duration-[0.3s] ease-[ease] text-[white] transition-[background-color] hover:bg-sky-700"
            onClick={(e) => {
              e.preventDefault();
              if (onBook) onBook();
            }}
        >
          Book Experience
        </button>
      </div>
    </article>
    </Link>
  );
}
