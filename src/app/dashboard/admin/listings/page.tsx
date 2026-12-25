import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminListings } from "@/components/admin/admin-listings";

export const metadata: Metadata = { title: "Manage Listings | Bechedaw" };

export default function AdminListingsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">Manage Listings</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <AdminListings />
      </Suspense>
    </main>
  );
}
