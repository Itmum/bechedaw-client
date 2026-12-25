import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/session";
import type { Listing } from "@/lib/types";

async function getAllListings(): Promise<Listing[] | null> {
  // The token tells our server that we are the admin
  const { token } = await auth.api.getToken({ headers: await headers() });

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/admin`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // the server is not running
  }
}

export async function AdminListings() {
  await requireRole("admin");
  const listings = await getAllListings();

  if (!listings) {
    return <p className="mt-8">We could not load the products. Please try again later.</p>;
  }

  return (
    <ul className="mt-8">
      {listings.map((listing) => (
        <li key={listing._id}>
          {listing.title} - {listing.status}
        </li>
      ))}
    </ul>
  );
}
