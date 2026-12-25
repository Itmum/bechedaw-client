import type { Metadata } from "next";
import { Suspense } from "react";
import { MyOrders } from "@/components/orders/my-orders";

export const metadata: Metadata = { title: "My Orders | Bechedaw" };

export default function MyOrdersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">My Orders</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <MyOrders />
      </Suspense>
    </main>
  );
}
