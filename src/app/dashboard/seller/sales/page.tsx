import type { Metadata } from "next";
import { Suspense } from "react";
import { MySales } from "@/components/orders/my-sales";

export const metadata: Metadata = { title: "My Sales | Bechedaw" };

export default function MySalesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">My Sales</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <MySales />
      </Suspense>
    </main>
  );
}
