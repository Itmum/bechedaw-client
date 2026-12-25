import Link from "next/link";
import { headers } from "next/headers";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { requireLogin } from "@/lib/session";

// Stripe sends the buyer back to /payment/success?session_id=...
// Anybody can write this address, so our server asks Stripe if it is really paid.
export async function PaymentResult({ searchParams }: Pick<PageProps<"/payment/success">, "searchParams">) {
  await requireLogin();
  const { session_id } = await searchParams;
  const { token } = await auth.api.getToken({ headers: await headers() });

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ sessionId: session_id }),
  }).catch(() => null); // null means we could not reach the server
  const result = res ? await res.json() : { message: "We could not reach the server. Please refresh this page." };

  let title = "Payment not confirmed";
  let text = result.message;

  if (result.paymentStatus === "paid") {
    title = "Payment successful";
    text = "Thank you! The seller will send your product soon.";
  }
  if (result.paymentStatus === "refunded") {
    title = "Product already sold";
    text = "Another buyer was faster. We sent your money back.";
  }

  return (
    <>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-muted-foreground">{text}</p>

      <Button render={<Link href="/listings" />} nativeButton={false} className="mt-8 h-12 px-6 text-base">
        Browse listings
      </Button>
    </>
  );
}
