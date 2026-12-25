import Image from "next/image";
import { notFound } from "next/navigation";
import { AddressForm } from "@/components/checkout/address-form";
import { requireLogin } from "@/lib/session";
import type { Listing } from "@/lib/types";

export async function Checkout({ params }: Pick<PageProps<"/checkout/[id]">, "params">) {
  const user = await requireLogin();
  const { id } = await params; // the id of the product

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${id}`);
  if (!res.ok) notFound();
  const listing: Listing = await res.json();
  const photo = listing.images[0];

  return (
    <div className="mt-8 grid gap-10 md:grid-cols-2">
      <AddressForm listingId={listing._id} name={user.name} />

      <section className="h-fit rounded-xl border p-5">
        <h2 className="text-xl font-semibold">Your product</h2>

        <div className="mt-4 flex items-center gap-4">
          {photo && (
            <Image src={photo} alt={listing.title} width={96} height={72} className="h-18 w-24 rounded-lg object-cover" />
          )}
          <p className="font-medium">{listing.title}</p>
        </div>

        <p className="mt-5 flex justify-between border-t pt-4 text-lg font-bold">
          Total <span>৳{listing.price.toLocaleString("en-US")}</span>
        </p>
      </section>
    </div>
  );
}
