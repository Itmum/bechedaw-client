import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddProductForm } from "@/components/listings/add-product-form";
import { getCategories } from "@/lib/categories";
import { getFromServer } from "@/lib/get-from-server";
import { requireRole } from "@/lib/session";
import type { Listing } from "@/lib/types";

export const metadata: Metadata = { title: "Edit Product | Bechedaw" };

async function EditProduct({ params }: Pick<PageProps<"/dashboard/seller/listings/[id]/edit">, "params">) {
  await requireRole("seller");
  const { id } = await params;

  // Find this product in the seller's own products
  const listings: Listing[] = (await getFromServer("/listings/my")) ?? [];
  const listing = listings.find((item) => item._id === id);
  if (!listing || listing.status === "sold") notFound();

  const categories = await getCategories();
  return <AddProductForm categories={categories} listing={listing} />;
}

export default function EditProductPage({ params }: PageProps<"/dashboard/seller/listings/[id]/edit">) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-14">
      <h1 className="text-3xl font-bold">Edit product</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <EditProduct params={params} />
      </Suspense>
    </main>
  );
}
