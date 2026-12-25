import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Payment Cancelled | Bechedaw" };

export default function PaymentCancelPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Payment cancelled</h1>
      <p className="mt-3 text-muted-foreground">You did not pay anything. You can try again any time.</p>

      <Button render={<Link href="/listings" />} nativeButton={false} className="mt-8 h-12 px-6 text-base">
        Browse listings
      </Button>
    </main>
  );
}
