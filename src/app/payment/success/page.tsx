import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentResult } from "@/components/payment/payment-result";

export const metadata: Metadata = { title: "Payment | Bechedaw" };

export default function PaymentSuccessPage({ searchParams }: PageProps<"/payment/success">) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-20 text-center">
      <Suspense fallback={<p>Checking your payment...</p>}>
        <PaymentResult searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
