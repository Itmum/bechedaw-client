import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getCategories } from "@/lib/categories";

export const metadata: Metadata = { title: "Categories | Bechedaw" };

async function CategoryList() {
  const categories = await getCategories();
  if (categories.length === 0) {
    return <p className="mt-8">We could not load the categories. Please try again later.</p>;
  }

  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <li key={category._id}>
          {/* Opens the listings page with this category */}
          <Link href={`/listings?category=${category._id}`} className="block h-full rounded-xl border p-6 hover:border-primary">
            <h2 className="text-xl font-semibold">{category.name}</h2>
            <p className="mt-2 text-muted-foreground">{category.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function CategoriesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-4xl font-bold">Categories</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <CategoryList />
      </Suspense>
    </main>
  );
}
