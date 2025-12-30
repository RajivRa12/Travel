interface TrustBadgeProps {
  type: "verified" | "top-rated" | "popular" | "best-value";
}

export default function TrustBadge({ type }: TrustBadgeProps) {
  const badges = {
    verified: {
      label: "Verified",
      icon: "✓",
      color: "bg-green-100 text-green-700 border-green-300",
    },
    "top-rated": {
      label: "Top Rated",
      icon: "⭐",
      color: "bg-yellow-100 text-yellow-700 border-yellow-300",
    },
    popular: {
      label: "Popular",
      icon: "🔥",
      color: "bg-orange-100 text-orange-700 border-orange-300",
    },
    "best-value": {
      label: "Best Value",
      icon: "💎",
      color: "bg-blue-100 text-blue-700 border-blue-300",
    },
  };

  const badge = badges[type];

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${badge.color}`}>
      <span>{badge.icon}</span>
      {badge.label}
    </span>
  );
}

