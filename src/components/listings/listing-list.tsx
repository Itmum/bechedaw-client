import { ListingCard } from "@/components/listings/listing-card";
import type { Listing } from "@/lib/types";

// Asks our Express server for the listings
async function getListings(search: string, category: string): Promise<Listing[] | null> {
  try {
    const query = new URLSearchParams({ search, category }); // makes "search=iphone&category=ID"
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings?${query}`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // the server is not running
  }
}

export async function ListingList({ searchParams }: Pick<PageProps<"/listings">, "searchParams">) {
  const { search = "", category = "" } = await searchParams;
  const listings = await getListings(String(search), String(category));

  if (!listings) {
    return <p className="mt-8">We could not load the listings. Please try again later.</p>;
  }

  if (listings.length === 0) {
    return <p className="mt-8">No listings found.</p>;
  }

  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </ul>
  );
}
