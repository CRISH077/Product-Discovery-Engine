interface EmptyStateProps {
  query: string;
  onReset: () => void;
}

export default function EmptyState({ query, onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
      <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center text-4xl">
        🔍
      </div>
      <div>
        <h3 className="text-lg font-semibold text-slate-800">No matches found</h3>
        <p className="text-slate-500 text-sm mt-2 max-w-sm">
          We couldn't find any products matching{" "}
          <span className="font-medium text-slate-700">"{query}"</span>.
          Try different keywords or browse our full catalog.
        </p>
      </div>
      <button
        onClick={onReset}
        className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-xl transition-colors duration-200"
      >
        Show all products
      </button>
    </div>
  );
}
