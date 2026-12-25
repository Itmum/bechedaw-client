import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="bg-tag">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:py-20">
        {/* Left side: text and buttons */}
        <div>
          <h1 className="text-4xl font-bold text-balance sm:text-5xl lg:text-4xl xl:text-5xl">
            Sell what you don&apos;t use. <span className="lg:block">Buy what you need.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg">
            Bechedaw is a marketplace for pre-owned goods in Bangladesh, with approved sellers and safe payment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className={cn(buttonVariants(), "h-12 px-6 text-base")}>
              Start Selling
            </Link>
            <Link href="/listings" className={cn(buttonVariants({ variant: "outline" }), "h-12 px-6 text-base")}>
              Explore Listings
            </Link>
          </div>
        </div>

        {/* Right side: photo with a price tag */}
        <div className="relative">
          <Image
            src="/resource/hero-bicycle.jpg"
            alt="A white bicycle in front of a dark wall"
            width={1000}
            height={750}
            loading="eager"
            className="rounded-xl"
          />
          <p className="absolute bottom-4 left-4 rounded-md bg-tag px-4 py-2 font-heading text-2xl font-bold">৳14,500</p>
        </div>
      </div>
    </section>
  );
}
