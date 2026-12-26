import type { Metadata } from "next";
import { Suspense } from "react";
import { AddProductForm } from "@/components/listings/add-product-form";
import { getCategories } from "@/lib/categories";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Add Product | Bechedaw" };

// The form needs the categories from our server
async function AddProduct() {
  const user = await requireRole("seller");
  if (user.sellerStatus !== "approved") {
    return <p className="mt-8">Your seller account is {user.sellerStatus}. You can add products after an admin approves you.</p>;
  }

  const categories = await getCategories();
  return <AddProductForm categories={categories} />;
}

export default function AddProductPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-14">
      <h1 className="text-3xl font-bold">Add a product</h1>
      <p className="mt-2 text-muted-foreground">An admin checks every product before buyers can see it.</p>
      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <AddProduct />
      </Suspense>
    </main>
  );
}
