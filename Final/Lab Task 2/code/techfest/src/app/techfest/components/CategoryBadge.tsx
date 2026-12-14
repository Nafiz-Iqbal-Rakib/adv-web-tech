const badgeColors: Record<string, string> = {
  Coding: "bg-purple-100 text-purple-700",
  Workshop: "bg-teal-100 text-teal-700",
  Showcase: "bg-orange-100 text-orange-700",
};

export default function CategoryBadge({ category }: { category: string }) {
  const colorClass = badgeColors[category] ?? "bg-slate-100 text-slate-700";

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colorClass}`}
    >
      {category}
    </span>
  );
}
