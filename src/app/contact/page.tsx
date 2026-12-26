import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact | Bechedaw" };

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold">Contact us</h1>
      <p className="mt-6 text-lg">Do you have a question or a problem with an order? Write to us.</p>

      <dl className="mt-8 grid gap-6 rounded-xl border p-6 sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Email</dt>
          <dd className="mt-1 font-medium">
            <a href="mailto:support@bechedaw.com" className="text-primary hover:underline">
              support@bechedaw.com
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Address</dt>
          <dd className="mt-1 font-medium">Dhaka, Bangladesh</dd>
        </div>
      </dl>

      <p className="mt-6 text-muted-foreground">If you write about an order, please add the name of the product.</p>
    </main>
  );
}
