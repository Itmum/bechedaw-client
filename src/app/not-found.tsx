import Link from "next/link";
import { Button } from "@/components/ui/button";

// Next.js shows this page when an address does not exist
export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-20 text-center">
      <p className="font-heading text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-3xl font-bold">We could not find this page</h1>
      <p className="mt-3 text-muted-foreground">The address is wrong, or the product is already sold.</p>

      <Button render={<Link href="/listings" />} nativeButton={false} className="mt-8 h-12 px-6 text-base">
        Browse listings
      </Button>
    </main>
  );
}
