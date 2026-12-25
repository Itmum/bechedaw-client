import type { Metadata } from "next";
import { Suspense } from "react";
import { Checkout } from "@/components/checkout/checkout";

export const metadata: Metadata = { title: "Checkout | Bechedaw" };

export default function CheckoutPage({ params }: PageProps<"/checkout/[id]">) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-14">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <Checkout params={params} />
      </Suspense>
    </main>
  );
}
