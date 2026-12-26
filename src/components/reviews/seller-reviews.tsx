import type { Review } from "@/lib/types";

async function getReviews(sellerId: string): Promise<Review[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews/seller/${sellerId}`);
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return []; // the server is not running
  }
}

export async function SellerReviews({ sellerId }: { sellerId: string }) {
  const reviews = await getReviews(sellerId);

  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold">Reviews of this seller</h2>
      {reviews.length === 0 && <p className="mt-4 text-muted-foreground">No reviews yet.</p>}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {reviews.map((review) => (
          <article key={review._id} className="rounded-xl border p-5">
            {/* "★".repeat(4) makes ★★★★ */}
            <p aria-label={`${review.rating} of 5 stars`} role="img" className="text-lg text-primary">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </p>
            <p className="mt-2">{review.comment}</p>
            <p className="mt-3 text-muted-foreground">{review.reviewerName ?? "Bechedaw buyer"}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
