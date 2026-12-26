import Link from "next/link";
import { DeleteProductButton } from "@/components/listings/delete-product-button";
import { StatusLabel } from "@/components/orders/status-label";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getFromServer } from "@/lib/get-from-server";
import { requireRole } from "@/lib/session";
import type { Listing } from "@/lib/types";

export async function MyProducts() {
  await requireRole("seller");
  const listings: Listing[] | null = await getFromServer("/listings/my");

  if (!listings) {
    return <p className="mt-8">We could not load your products. Please try again later.</p>;
  }
  if (listings.length === 0) {
    return <p className="mt-8">You have no products yet.</p>;
  }

  return (
    <div className="mt-8 rounded-xl border">
      <Table className="text-base">
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Product</TableHead>
            <TableHead className="px-4">Price</TableHead>
            <TableHead className="px-4">Status</TableHead>
            <TableHead className="px-4">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listings.map((listing) => (
            <TableRow key={listing._id}>
              <TableCell className="px-4 py-3 font-medium">{listing.title}</TableCell>
              <TableCell className="px-4 py-3">৳{listing.price.toLocaleString("en-US")}</TableCell>
              <TableCell className="px-4 py-3">
                <StatusLabel status={listing.status} />
              </TableCell>
              <TableCell className="px-4 py-3">
                {listing.status !== "sold" && (
                  <div className="flex gap-2">
                    <Link
                      href={`/dashboard/seller/listings/${listing._id}/edit`}
                      className={buttonVariants({ variant: "outline", size: "lg" })}
                    >
                      Edit
                    </Link>
                    <DeleteProductButton listingId={listing._id} title={listing.title} />
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
