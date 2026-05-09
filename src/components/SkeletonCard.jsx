export default function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden glass-card">
      <div className="h-44 skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-5 w-3/4 rounded-lg skeleton" />
        <div className="flex gap-2">
          <div className="h-5 w-14 rounded-md skeleton" />
          <div className="h-4 w-14 rounded-md skeleton" />
          <div className="h-4 w-16 rounded-md skeleton" />
        </div>
        <div className="h-3 w-full rounded-md skeleton" />
        <div className="h-10 w-full rounded-xl skeleton" />
      </div>
    </div>
  );
}

export function SkeletonProductCard() {
  return (
    <div className="rounded-2xl overflow-hidden glass-card">
      <div className="h-40 skeleton" />
      <div className="p-3.5 space-y-3">
        <div className="h-4 w-3/4 rounded-md skeleton" />
        <div className="flex justify-between items-center">
          <div className="h-5 w-16 rounded-md skeleton" />
          <div className="w-9 h-9 rounded-xl skeleton" />
        </div>
      </div>
    </div>
  );
}
