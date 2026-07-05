export function ProductCardSkeleton() {
  return (
    <div className="card p-3 flex gap-3 animate-pulse">
      <div className="w-28 h-28 rounded-xl bg-gray-200" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-5 bg-gray-200 rounded w-1/3" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-2/3 mt-auto" />
      </div>
    </div>
  );
}

export function FeedSkeleton() {
  return (
    <div className="space-y-3 py-4">
      <div className="flex gap-2 overflow-hidden">
        {[1,2,3,4,5].map(i => <div key={i} className="h-8 w-24 rounded-full bg-gray-200 flex-shrink-0 animate-pulse" />)}
      </div>
      {[1,2,3,4].map(i => <ProductCardSkeleton key={i} />)}
    </div>
  );
}
