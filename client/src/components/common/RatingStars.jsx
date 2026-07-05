import { Star } from 'lucide-react';

export default function RatingStars({ rating, count, size = 14, interactive = false, onChange }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          disabled={!interactive}
          onClick={() => interactive && onChange?.(star)}
          className={interactive ? 'cursor-pointer' : 'cursor-default'}
        >
          <Star
            size={size}
            className={star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-200'}
            fill={star <= Math.round(rating) ? '#FBBF24' : 'transparent'}
          />
        </button>
      ))}
      {count !== undefined && <span className="text-xs text-gray-400 ml-1">({count})</span>}
    </div>
  );
}
