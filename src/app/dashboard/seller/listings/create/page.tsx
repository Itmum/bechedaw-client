import type { Metadata } from "next";
import { AddProductForm } from "@/components/listings/add-product-form";

export const metadata: Metadata = { title: "Add Product | Bechedaw" };

export default function AddProductPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-14">
      <h1 className="text-3xl font-bold">Add a product</h1>
      <p className="mt-2 text-muted-foreground">An admin checks every product before buyers can see it.</p>
      <AddProductForm />
    </main>
  );
}
