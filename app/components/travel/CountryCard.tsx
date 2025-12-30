import Link from "next/link";

interface CountryCardProps {
  name: string;
  image: string;
  statesCount?: number;
  href: string;
}

export default function CountryCard({
  name,
  image,
  statesCount,
  href,
}: CountryCardProps) {
  return (
    <Link href={href} className="block">
      <article className="overflow-hidden rounded-2xl cursor-pointer bg-white shadow-lg hover:shadow-xl transition-all duration-300 h-full">
        <div
          className="relative bg-center bg-cover h-56"
          style={{
            backgroundImage: `url('${image}')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <h3 className="m-0 text-2xl font-bold">{name}</h3>
            {statesCount && (
              <p className="mx-0 mt-2 mb-0 text-sm opacity-90">
                {statesCount} States/Regions
              </p>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

