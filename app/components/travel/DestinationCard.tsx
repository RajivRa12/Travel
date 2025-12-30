interface DestinationCardProps {
  name: string;
  image: string;
  tours: string;
}

export default function DestinationCard({ name, image, tours }: DestinationCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl cursor-pointer bg-[white] shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
      <div
        className="relative bg-center bg-cover h-[220px]"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      >
        <div className="absolute inset-x-0 bottom-0 p-5 text-[white]">
          <h3 className="m-0 text-2xl font-semibold">{name}</h3>
          <p className="mx-0 mt-1 mb-0 text-sm opacity-90">{tours}</p>
        </div>
      </div>
    </article>
  );
}
