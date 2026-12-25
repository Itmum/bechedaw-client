import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingList } from "@/components/listings/listing-list";

export const metadata: Metadata = { title: "Browse Listings | Bechedaw" };

export default function ListingsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Browse Listings</h1>

      {/* Shows "Loading..." until the server answers */}
      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <ListingList />
      </Suspense>
    </main>
  );
}
