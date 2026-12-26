import type { Metadata } from "next";
import { Suspense } from "react";
import { MyProducts } from "@/components/listings/my-products";

export const metadata: Metadata = { title: "My Products | Bechedaw" };

export default function MyProductsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">My Products</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <MyProducts />
      </Suspense>
    </main>
  );
}
