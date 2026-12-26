import { ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SellerReviews } from "@/components/reviews/seller-reviews";
import { Button } from "@/components/ui/button";
import type { Listing } from "@/lib/types";

export async function ListingDetails({ params }: Pick<PageProps<"/listings/[id]">, "params">) {
  const { id } = await params; // the last part of the address: /listings/THIS

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${id}`);
  if (!res.ok) notFound(); // shows the 404 page

  const listing: Listing = await res.json();

  const photo = listing.images[0]; // the first photo, or undefined

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-muted">
          {photo ? (
            <Image
              src={photo}
              alt={listing.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading="eager"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center">
              <ImageOff className="size-12 text-muted-foreground" aria-label="No photo" />
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">{listing.title}</h1>
          <p className="mt-4 w-fit rounded-md bg-tag px-4 py-2 font-heading text-2xl font-bold">
            ৳{listing.price.toLocaleString("en-US")}
          </p>

          <dl className="mt-6 grid gap-2">
            <div className="flex gap-2">
              <dt className="text-muted-foreground">Condition:</dt>
              <dd className="font-medium capitalize">{listing.condition}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-muted-foreground">Location:</dt>
              <dd className="font-medium">{listing.location}</dd>
            </div>
          </dl>

          <Button render={<Link href={`/checkout/${listing._id}`} />} nativeButton={false} className="mt-8 h-12 px-8 text-base">
            Buy now
          </Button>

          <h2 className="mt-8 text-xl font-semibold">Description</h2>
          <p className="mt-2 whitespace-pre-line">{listing.description}</p>
        </div>
      </div>
      <SellerReviews sellerId={listing.sellerId} />
    </>
  );
}
