import { useState, FormEvent, KeyboardEvent } from "react";
import { Search, Sparkles } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const EXAMPLE_QUERIES = [
  "I want a phone under $500",
  "Recommend a gaming laptop",
  "Best headphones for music",
  "Smart TV with OLED display",
  "Wireless earbuds for workouts",
];

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (query.trim() && !isLoading) {
        onSearch(query.trim());
      }
    }
  }

  function handleExample(example: string) {
    setQuery(example);
    onSearch(example);
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-start rounded-2xl border border-slate-200 bg-white shadow-lg focus-within:ring-2 focus-within:ring-violet-500 focus-within:border-violet-500 transition-all duration-200">
          <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400 shrink-0" />
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe what you're looking for... (e.g. 'I want a phone under $500')"
            rows={2}
            className="flex-1 resize-none bg-transparent pl-12 pr-24 py-4 text-slate-800 placeholder:text-slate-400 focus:outline-none text-base leading-relaxed"
          />
          <div className="absolute right-3 bottom-3">
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-medium text-sm transition-colors duration-200"
            >
              <Sparkles className="h-4 w-4" />
              {isLoading ? "Thinking..." : "Ask AI"}
            </button>
          </div>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {EXAMPLE_QUERIES.map((example) => (
          <button
            key={example}
            onClick={() => handleExample(example)}
            disabled={isLoading}
            className="px-3 py-1.5 text-xs font-medium text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
