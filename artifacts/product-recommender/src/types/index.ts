export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
}

export type RecommendationStatus = "idle" | "loading" | "success" | "error";

export interface RecommendationState {
  status: RecommendationStatus;
  recommendedIds: string[];
  error: string | null;
}
