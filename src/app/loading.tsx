export default function Loading() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pt-36 pb-20 md:px-10">
      <div className="h-6 w-28 animate-pulse rounded-full bg-brand-soft" />
      <div className="mt-4 h-16 w-2/3 animate-pulse rounded-2xl bg-brand-soft" />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-[26px] border border-brand/15 bg-white">
            <div className="aspect-square w-full animate-pulse bg-brand-soft" />
            <div className="space-y-3 p-6">
              <div className="h-3 w-24 animate-pulse rounded-full bg-brand-soft" />
              <div className="h-7 w-3/4 animate-pulse rounded-xl bg-brand-soft" />
              <div className="h-4 w-full animate-pulse rounded-full bg-brand-soft" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
