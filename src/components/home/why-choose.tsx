import { BadgeCheck, ClipboardCheck, ShieldCheck, Star } from "lucide-react";

const reasons = [
  { icon: BadgeCheck, title: "Verified sellers", text: "An admin approves every seller." },
  { icon: ClipboardCheck, title: "Moderated listings", text: "We check every listing before you see it." },
  { icon: ShieldCheck, title: "Secure payments", text: "You pay safely with Stripe." },
  { icon: Star, title: "Community reviews", text: "Real buyers review the sellers." },
];

export function WhyChoose() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Why choose Bechedaw</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li key={reason.title}>
              <reason.icon className="size-9 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold">{reason.title}</h3>
              <p className="mt-1">{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
