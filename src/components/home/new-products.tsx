import Link from "next/link";
import { ListingCard } from "@/components/listings/listing-card";
import type { Listing } from "@/lib/types";

async function getListings(): Promise<Listing[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings`);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return []; // the server is not running
  }
}

export async function NewProducts() {
  const listings = await getListings(); // the newest is first
  if (listings.length === 0) return null; // nothing to show

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-3xl font-bold sm:text-4xl">New products</h2>
        <Link href="/listings" className="font-medium text-primary hover:underline">
          See all products
        </Link>
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {listings.slice(0, 4).map((listing) => (
          <ListingCard key={listing._id} listing={listing} />
        ))}
      </ul>
    </section>
  );
}
