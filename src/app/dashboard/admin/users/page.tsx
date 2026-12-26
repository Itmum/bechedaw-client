import type { Metadata } from "next";
import { Suspense } from "react";
import { AllUsers } from "@/components/admin/all-users";

export const metadata: Metadata = { title: "Users | Bechedaw" };

export default function UsersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-14">
      <h1 className="text-3xl font-bold">Users</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <AllUsers />
      </Suspense>
    </main>
  );
}
