import { Suspense } from "react";
import { CallToAction } from "@/components/home/call-to-action";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { NewProducts } from "@/components/home/new-products";
import { WhyChoose } from "@/components/home/why-choose";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Suspense fallback={<p className="px-4 py-16 text-center">Loading products...</p>}>
        <NewProducts />
      </Suspense>
      <HowItWorks />
      <WhyChoose />
      <CallToAction />
    </main>
  );
}
