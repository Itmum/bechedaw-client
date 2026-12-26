import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About Us | Bechedaw" };

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold">About Bechedaw</h1>
      <p className="mt-6 text-lg">
        Bechedaw is a place to buy and sell used things in Bangladesh. The name comes from the Bangla words for &quot;sell
        it&quot;.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">Why we made it</h2>
      <p className="mt-3">
        Many people sell used things in social media groups. It is hard to search there, and hard to know who you can trust.
        On Bechedaw, an admin checks every seller and every product before you see it.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">How we keep it safe</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Sellers need approval before they can sell.</li>
        <li>You pay online, not with cash to a stranger.</li>
        <li>Only real buyers can write a review.</li>
      </ul>

      <Button render={<Link href="/listings" />} nativeButton={false} className="mt-10 h-12 px-6 text-base">
        Browse listings
      </Button>
    </main>
  );
}
