export default function HeroSkeleton() {
  return (
    <div className="col-span-2 rounded-3xl bg-[#111926] p-6 shimmer animate-pulse">
      <div className="h-10 w-64 bg-zinc-700 rounded mb-4" />
      <div className="h-5 w-32 bg-zinc-700 rounded mb-8" />

      <div className="grid grid-cols-3 gap-4">
        <div className="h-16 bg-zinc-700 rounded-xl" />
        <div className="h-16 bg-zinc-700 rounded-xl" />
        <div className="h-16 bg-zinc-700 rounded-xl" />
      </div>
    </div>
  );
}