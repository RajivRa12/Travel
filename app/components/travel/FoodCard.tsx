interface FoodCardProps {
  name: string;
  location: string;
  type: string;
  image: string;
}

export default function FoodCard({ name, location, type, image }: FoodCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl cursor-pointer bg-[white] shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
      <div
        className="bg-center bg-cover h-[200px]"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      />
      <div className="p-5">
        <h3 className="mb-2 text-xl font-semibold text-zinc-800">{name}</h3>
        <p className="mb-2 text-sm text-stone-500">📍 {location}</p>
        <span className="inline-block px-3 py-1.5 text-xs font-semibold text-sky-600 bg-sky-100 rounded-3xl">
          {type}
        </span>
      </div>
    </article>
  );
}
