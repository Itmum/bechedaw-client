import { ListingCard } from "@/components/listings/listing-card";
import type { Listing } from "@/lib/types";

// Asks our Express server for the listings
async function getListings(): Promise<Listing[] | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // the server is not running
  }
}

export async function ListingList() {
  const listings = await getListings();

  if (!listings) {
    return <p className="mt-8">We could not load the listings. Please try again later.</p>;
  }

  if (listings.length === 0) {
    return <p className="mt-8">There are no listings yet.</p>;
  }

  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </ul>
  );
}
