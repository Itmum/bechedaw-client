import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Category } from "@/lib/types";

async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return []; // the server is not running
  }
}

// The form puts the choices in the address: /listings?search=iphone&category=ID
export async function SearchBox({ searchParams }: Pick<PageProps<"/listings">, "searchParams">) {
  const { search = "", category = "" } = await searchParams;
  const categories = await getCategories();

  return (
    <Form action="/listings" className="flex max-w-3xl flex-wrap gap-2">
      <Input
        key={String(search)} // a new word makes a new input, so the Back button shows the right word
        type="search"
        name="search"
        defaultValue={search}
        placeholder="Search for a product"
        aria-label="Search for a product"
        className="h-11 min-w-48 flex-1"
      />
      <select
        key={`category-${category}`}
        name="category"
        defaultValue={category}
        aria-label="Category"
        className="h-11 min-w-44 flex-1 rounded-lg border bg-background px-3 sm:flex-none"
      >
        <option value="">All categories</option>
        {categories.map((item) => (
          <option key={item._id} value={item._id}>
            {item.name}
          </option>
        ))}
      </select>
      <Button type="submit" className="h-11 px-5 text-base">
        Search
      </Button>
    </Form>
  );
}
