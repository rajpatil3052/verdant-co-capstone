export default function RatingStars({ rating = 0, numReviews = 0, size = "sm" }) {
  const rounded = Math.round(rating * 2) / 2; // nearest half star
  const textSize = size === "lg" ? "text-sm" : "text-xs";

  return (
    <div className={`flex items-center gap-1.5 ${textSize} text-charcoal/70`}>
      <span className="flex text-clay" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= rounded;
          const half = !filled && i + 0.5 === rounded;
          return (
            <span key={i} className="relative">
              <span className={filled ? "opacity-100" : "opacity-25"}>★</span>
              {half && (
                <span className="absolute inset-0 overflow-hidden w-1/2 opacity-100">★</span>
              )}
            </span>
          );
        })}
      </span>
      <span className="font-mono">{rating.toFixed(1)}</span>
      {numReviews > 0 && <span className="text-charcoal/45">({numReviews})</span>}
    </div>
  );
}
