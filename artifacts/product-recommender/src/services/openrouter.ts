import { OPENROUTER_API_KEY, OPENROUTER_API_URL, OPENROUTER_MODEL } from "@/config";
import { Product } from "@/types";

function buildPrompt(query: string, products: Product[]): string {
  const catalog = products
    .map(
      (p) =>
        `ID: ${p.id} | Name: ${p.name} | Category: ${p.category} | Price: $${p.price} | Description: ${p.description}`,
    )
    .join("\n");

  return `You are a helpful product recommendation assistant. Based on the user's request, recommend the most relevant products from the catalog below.

User request: "${query}"

Product catalog:
${catalog}

Instructions:
- Analyze the user's request carefully (price constraints, category preferences, use cases).
- Return ONLY a valid JSON array of matching product IDs (as strings), ordered by relevance.
- If no products match, return an empty array: []
- Return ONLY the JSON array — no explanation, no markdown, no extra text.

Example response: ["3","7","12"]`;
}

export async function getRecommendations(
  query: string,
  products: Product[],
): Promise<string[]> {
  if (!OPENROUTER_API_KEY) {
    throw new Error(
      "VITE_OPENROUTER_API_KEY is not set. Please add it to your environment variables.",
    );
  }

  const response = await fetch(OPENROUTER_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "AI Product Recommender",
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        {
          role: "user",
          content: buildPrompt(query, products),
        },
      ],
      temperature: 0.2,
      max_tokens: 200,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData?.error?.message ||
        `OpenRouter API error: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();
  const content: string = data?.choices?.[0]?.message?.content ?? "";

  try {
    const jsonMatch = content.match(/\[.*?\]/s);
    if (!jsonMatch) return [];
    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((id) => String(id)).filter((id) => id.trim() !== "");
  } catch {
    return [];
  }
}
