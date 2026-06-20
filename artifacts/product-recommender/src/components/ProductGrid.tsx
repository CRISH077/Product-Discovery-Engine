import { Product } from "@/types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  recommendedIds: string[];
  isFiltered: boolean;
}

export default function ProductGrid({ products, recommendedIds, isFiltered }: ProductGridProps) {
  const displayProducts = isFiltered
    ? products.filter((p) => recommendedIds.includes(p.id))
    : products;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {displayProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isRecommended={recommendedIds.includes(product.id)}
        />
      ))}
    </div>
  );
}
