import { headers } from "next/headers";
import { ApproveButtons } from "@/components/admin/approve-buttons";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/session";
import type { Listing } from "@/lib/types";

// Every status has its own colour
const statusColors: Record<string, string> = {
  pending: "bg-tag",
  active: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  sold: "bg-muted",
};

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
    <div className="mt-8 rounded-xl border">
      <Table className="text-base">
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Product</TableHead>
            <TableHead className="px-4">Price</TableHead>
            <TableHead className="px-4">Location</TableHead>
            <TableHead className="px-4">Status</TableHead>
            <TableHead className="px-4">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listings.map((listing) => (
            <TableRow key={listing._id}>
              <TableCell className="px-4 py-3 font-medium">{listing.title}</TableCell>
              <TableCell className="px-4 py-3">৳{listing.price.toLocaleString("en-US")}</TableCell>
              <TableCell className="px-4 py-3">{listing.location}</TableCell>
              <TableCell className="px-4 py-3">
                <span className={`rounded-md px-2 py-1 text-sm font-medium capitalize ${statusColors[listing.status]}`}>
                  {listing.status}
                </span>
              </TableCell>
              <TableCell className="px-4 py-3">
                {listing.status === "pending" && <ApproveButtons listingId={listing._id} />}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
