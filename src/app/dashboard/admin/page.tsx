import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminStats } from "@/components/admin/admin-stats";

export const metadata: Metadata = { title: "Admin Dashboard | Bechedaw" };

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">Overview</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <AdminStats />
      </Suspense>
    </main>
  );
}
