const steps = [
  { title: "Register as a seller", text: "Create an account and tell us what you want to sell." },
  { title: "Get approved", text: "An admin checks your application." },
  { title: "List your product", text: "Add photos, a price and an honest description." },
  { title: "Earn money", text: "The buyer pays online and you send the item." },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
      <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
      <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title}>
            {/* index starts at 0, so we add 1 */}
            <span className="inline-block rounded-md bg-tag px-4 py-1 font-heading text-xl font-bold">{index + 1}</span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-1 text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
