import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms | Bechedaw" };

const rules = [
  { title: "Your account", text: "Use your real name and keep your password secret. We can block an account that breaks the rules." },
  { title: "Selling", text: "Sell only things that you own. Show real photos and write the real condition. An admin checks every product." },
  { title: "Buying", text: "You pay online before the seller sends the product. If another buyer was faster, you get your money back." },
  { title: "Reviews", text: "You can review an order after you received it. Please be honest and polite." },
];

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold">Terms</h1>
      <p className="mt-6 text-lg">Please read these simple rules before you use Bechedaw.</p>

      {rules.map((rule) => (
        <section key={rule.title} className="mt-8">
          <h2 className="text-2xl font-semibold">{rule.title}</h2>
          <p className="mt-2">{rule.text}</p>
        </section>
      ))}
    </main>
  );
}
