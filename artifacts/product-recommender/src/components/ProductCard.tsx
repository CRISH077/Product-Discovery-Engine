import { useState } from "react";
import { Product } from "@/types";
import { Tag } from "lucide-react";

interface ProductCardProps {
  product: Product;
  isRecommended?: boolean;
}

export default function ProductCard({ product, isRecommended = false }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`group relative flex flex-col bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isRecommended
          ? "border-violet-400 shadow-violet-100 shadow-md ring-1 ring-violet-300"
          : "border-slate-100 shadow-sm"
      }`}
    >
      {isRecommended && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-violet-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
          <span>✦</span> Recommended
        </div>
      )}

      <div className="relative overflow-hidden bg-slate-50 aspect-square">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-slate-800 text-sm leading-snug line-clamp-2">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <Tag className="h-3 w-3 text-slate-400" />
          <span className="text-xs text-slate-500 font-medium">{product.category}</span>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 flex-1">
          {product.description}
        </p>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toLocaleString()}
          </span>
          <button className="text-xs font-medium text-violet-600 hover:text-violet-800 transition-colors">
            View details →
          </button>
        </div>
      </div>
    </div>
  );
}
