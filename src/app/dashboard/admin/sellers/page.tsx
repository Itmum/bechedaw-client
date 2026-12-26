import type { Metadata } from "next";
import { Suspense } from "react";
import { NewSellers } from "@/components/admin/new-sellers";

export const metadata: Metadata = { title: "New Sellers | Bechedaw" };

export default function NewSellersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">New Sellers</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <NewSellers />
      </Suspense>
    </main>
  );
}
