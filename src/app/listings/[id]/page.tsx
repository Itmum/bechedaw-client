import { Suspense } from "react";
import { ListingDetails } from "@/components/listings/listing-details";

export default function ListingDetailsPage({ params }: PageProps<"/listings/[id]">) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <Suspense fallback={<p>Loading...</p>}>
        <ListingDetails params={params} />
      </Suspense>
    </main>
  );
}
