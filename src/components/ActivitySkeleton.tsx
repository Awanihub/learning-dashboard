export default function ActivitySkeleton() {
  return (
     <div className="rounded-3xl bg-[#111926] p-6 shimmer animate-pulse">
      <div className="h-8 w-40 bg-zinc-700 rounded mb-6" />

      <div className="grid grid-cols-10 gap-2">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="w-4 h-4 rounded bg-zinc-700"
          />
        ))}
      </div>
    </div>
  );
}