import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingList } from "@/components/listings/listing-list";
import { SearchBox } from "@/components/listings/search-box";

export const metadata: Metadata = { title: "Browse Listings | Bechedaw" };

export default function ListingsPage({ searchParams }: PageProps<"/listings">) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Browse Listings</h1>

      <div className="mt-6 min-h-11">
        <Suspense>
          <SearchBox searchParams={searchParams} />
        </Suspense>
      </div>

      {/* Shows "Loading..." until the server answers */}
      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <ListingList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
