import type { Category } from "@/lib/types";

// Asks our server for the categories
export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return []; // the server is not running
  }
}
