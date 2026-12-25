import { notFound } from "next/navigation";
import type { Listing } from "@/lib/types";

export async function ListingDetails({ params }: Pick<PageProps<"/listings/[id]">, "params">) {
  const { id } = await params; // the last part of the address: /listings/THIS

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${id}`);
  if (!res.ok) notFound(); // shows the 404 page

  const listing: Listing = await res.json();

  return <h1 className="text-3xl font-bold">{listing.title}</h1>;
}
