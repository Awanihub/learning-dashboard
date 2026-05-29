export default function SkeletonCard() {
  return (
    <div
      className="
      bg-[#111926]
      rounded-2xl
      p-4
      shimmer *:animate-pulse
      "
    >
      <div className="w-10 h-10 bg-zinc-700 rounded-xl mb-4" />
      <div className="h-5 w-40 bg-zinc-700 rounded mb-4" />
      <div className="w-full h-4 bg-zinc-700 rounded-full mb-3" />
      <div className="h-4 w-24 bg-zinc-700 rounded" />
    </div>
  );
}