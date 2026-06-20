import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getRecommendations } from "@/services/openrouter";
import { RecommendationState } from "@/types";
import SearchBar from "@/components/SearchBar";
import ProductGrid from "@/components/ProductGrid";
import ProductCard from "@/components/ProductCard";
import LoadingState from "@/components/LoadingState";
import EmptyState from "@/components/EmptyState";
import ErrorBanner from "@/components/ErrorBanner";

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

export default function App() {
  const [state, setState] = useState<RecommendationState>({
    status: "idle",
    recommendedIds: [],
    error: null,
  });
  const [lastQuery, setLastQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const isFiltered = state.status === "success" && state.recommendedIds.length > 0;

  const filteredByCategory =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const displayedProducts = isFiltered
    ? filteredByCategory.filter((p) => state.recommendedIds.includes(p.id))
    : filteredByCategory;

  async function handleSearch(query: string) {
    setLastQuery(query);
    setState({ status: "loading", recommendedIds: [], error: null });
    setActiveCategory("All");

    try {
      const ids = await getRecommendations(query, PRODUCTS);
      setState({ status: "success", recommendedIds: ids, error: null });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setState({ status: "error", recommendedIds: [], error: message });
    }
  }

  function handleReset() {
    setState({ status: "idle", recommendedIds: [], error: null });
    setLastQuery("");
  }

  function handleDismissError() {
    setState((prev) => ({ ...prev, error: null, status: "idle" }));
  }

  const showEmptyState =
    state.status === "success" && state.recommendedIds.length === 0;

  const showFilteredEmpty =
    isFiltered && displayedProducts.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-slate-50">
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-sm sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-violet-600 flex items-center justify-center shadow">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-none">ShopAI</h1>
              <p className="text-xs text-slate-500 mt-0.5">AI Product Recommender</p>
            </div>
          </div>
          <span className="hidden sm:block text-xs text-slate-400 font-medium border border-slate-200 rounded-full px-3 py-1 bg-slate-50">
            {PRODUCTS.length} products
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <section className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
            Find your perfect{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
              product match
            </span>
          </h2>
          <p className="text-slate-500 text-base">
            Describe what you're looking for in natural language and let AI find
            the best matches from our catalog.
          </p>
        </section>

        <SearchBar onSearch={handleSearch} isLoading={state.status === "loading"} />

        {state.error && (
          <ErrorBanner message={state.error} onDismiss={handleDismissError} />
        )}

        {isFiltered && (
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
              <p className="text-sm text-slate-600">
                Found{" "}
                <span className="font-semibold text-violet-600">
                  {state.recommendedIds.length}
                </span>{" "}
                {state.recommendedIds.length === 1 ? "match" : "matches"} for{" "}
                <span className="font-medium text-slate-800">"{lastQuery}"</span>
              </p>
            </div>
            <button
              onClick={handleReset}
              className="text-sm text-slate-500 hover:text-slate-800 underline underline-offset-2 transition-colors"
            >
              Clear results
            </button>
          </div>
        )}

        {!isFiltered && state.status !== "loading" && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-violet-300 hover:text-violet-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {state.status === "loading" ? (
          <LoadingState />
        ) : showEmptyState ? (
          <EmptyState query={lastQuery} onReset={handleReset} />
        ) : showFilteredEmpty ? (
          <div className="text-center py-10 text-slate-500 text-sm">
            No recommended products in this category.{" "}
            <button
              className="text-violet-600 hover:underline"
              onClick={() => setActiveCategory("All")}
            >
              Show all recommendations
            </button>
          </div>
        ) : (
          <div>
            {!isFiltered && (
              <p className="text-sm text-slate-500 mb-4">
                Showing{" "}
                <span className="font-medium text-slate-700">
                  {displayedProducts.length}
                </span>{" "}
                products
                {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
              </p>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {displayedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isRecommended={state.recommendedIds.includes(product.id)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-100 mt-16 py-8 text-center text-xs text-slate-400">
        <p>
          Powered by{" "}
          <a
            href="https://openrouter.ai"
            className="text-violet-500 hover:text-violet-700 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenRouter AI
          </a>{" "}
          · Built with React + Vite + TypeScript
        </p>
      </footer>
    </div>
  );
}
