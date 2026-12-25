import { CallToAction } from "@/components/home/call-to-action";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhyChoose } from "@/components/home/why-choose";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <WhyChoose />
      <CallToAction />
    </main>
  );
}
