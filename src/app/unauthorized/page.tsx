import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "No Access | Bechedaw" };

export default function UnauthorizedPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">You cannot open this page</h1>
      <p className="mt-3 text-muted-foreground">This page is for another type of account.</p>

      <Button render={<Link href="/" />} nativeButton={false} className="mt-8 h-12 px-6 text-base">
        Go to home
      </Button>
    </main>
  );
}
