import { ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/types";

export function ListingCard({ listing }: { listing: Listing }) {
  const photo = listing.images[0]; // the first photo, or undefined

  return (
    <li className="relative flex flex-col overflow-hidden rounded-xl border hover:border-primary">
      <div className="relative aspect-4/3 bg-muted">
        {photo ? (
          <Image
            src={photo}
            alt={listing.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <ImageOff className="size-10 text-muted-foreground" aria-label="No photo" />
          </div>
        )}
        <p className="absolute bottom-3 left-3 rounded-md bg-tag px-3 py-1 font-heading text-lg font-bold">
          ৳{listing.price.toLocaleString("en-US")}
        </p>
      </div>

      <div className="p-4">
        <h2 className="truncate text-lg font-semibold">
          {/* "after:inset-0" makes the whole card clickable, not only the title */}
          <Link href={`/listings/${listing._id}`} className="after:absolute after:inset-0">
            {listing.title}
          </Link>
        </h2>
        <p className="mt-1 capitalize">{listing.condition}</p>
        <p className="truncate text-muted-foreground">{listing.location}</p>
      </div>
    </li>
  );
}
