export function RouteSkeleton() {
  return (
    <div className="min-h-screen bg-[#FBF6EF]" aria-busy="true" aria-label="Loading page">
      <div className="bg-[#702C3B]/90 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[84rem] space-y-4">
          <div className="h-3 w-36 bg-[#C7A66A]/30" />
          <div className="h-12 w-3/4 max-w-xl bg-[#FBF6EF]/15" />
          <div className="h-4 w-2/3 max-w-lg bg-[#FBF6EF]/10" />
        </div>
      </div>
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-64 skeleton-ivory border border-[#E5D9C8]" />
        <div className="h-64 skeleton-ivory border border-[#E5D9C8]" />
        <div className="h-64 skeleton-ivory border border-[#E5D9C8]" />
      </div>
    </div>
  );
}
