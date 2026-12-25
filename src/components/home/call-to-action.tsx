import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CallToAction() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 text-center lg:py-20">
        <h2 className="text-3xl font-bold text-balance sm:text-4xl">Have something you don&apos;t use?</h2>
        <p className="mt-4 text-lg">Give it a new home and earn some money.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-foreground">
          <Link href="/register" className={cn(buttonVariants({ variant: "ghost" }), "h-12 bg-tag px-6 text-base hover:bg-tag/90")}>
            Become a Seller
          </Link>
          <Link href="/listings" className={cn(buttonVariants({ variant: "outline" }), "h-12 px-6 text-base")}>
            Browse Listings
          </Link>
        </div>
      </div>
    </section>
  );
}
