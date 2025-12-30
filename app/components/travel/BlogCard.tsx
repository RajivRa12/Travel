interface BlogCardProps {
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export default function BlogCard({ title, category, date, readTime, image }: BlogCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl cursor-pointer bg-[white] shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
      <div
        className="bg-center bg-cover h-[220px]"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      />
      <div className="p-6">
        <span className="inline-block px-3 py-1.5 mb-3 text-xs font-semibold text-sky-600 bg-sky-100 rounded-3xl">
          {category}
        </span>
        <h3 className="mb-3 text-2xl font-semibold text-zinc-800">{title}</h3>
        <div className="flex gap-4 text-sm text-stone-500">
          <span>{date}</span>
          <span>•</span>
          <span>{readTime}</span>
        </div>
      </div>
    </article>
  );
}
