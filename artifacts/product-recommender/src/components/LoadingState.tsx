export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-5">
      <div className="relative">
        <div className="h-14 w-14 rounded-full border-4 border-violet-100 border-t-violet-600 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-violet-600 text-lg">✦</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-slate-700 font-medium">AI is finding your best matches...</p>
        <p className="text-slate-400 text-sm mt-1">This usually takes a few seconds</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full mt-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-pulse">
            <div className="aspect-square bg-slate-100" />
            <div className="p-4 space-y-2">
              <div className="h-4 bg-slate-100 rounded-full w-3/4" />
              <div className="h-3 bg-slate-100 rounded-full w-1/2" />
              <div className="h-3 bg-slate-100 rounded-full w-full" />
              <div className="h-3 bg-slate-100 rounded-full w-5/6" />
              <div className="h-5 bg-slate-100 rounded-full w-1/3 mt-3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
