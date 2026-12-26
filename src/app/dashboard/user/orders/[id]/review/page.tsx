import type { Metadata } from "next";
import { Suspense } from "react";
import { ReviewForm } from "@/components/reviews/review-form";
import { requireLogin } from "@/lib/session";

export const metadata: Metadata = { title: "Leave a Review | Bechedaw" };

async function Review({ params }: Pick<PageProps<"/dashboard/user/orders/[id]/review">, "params">) {
  await requireLogin();
  const { id } = await params; // the id of the order
  return <ReviewForm orderId={id} />;
}

export default function ReviewPage({ params }: PageProps<"/dashboard/user/orders/[id]/review">) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-14">
      <h1 className="text-3xl font-bold">Leave a review</h1>

      <Suspense fallback={<p className="mt-8">Loading...</p>}>
        <Review params={params} />
      </Suspense>
    </main>
  );
}
