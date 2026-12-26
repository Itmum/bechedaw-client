import { SellerButtons } from "@/components/admin/seller-buttons";
import { getFromServer } from "@/lib/get-from-server";
import { requireRole } from "@/lib/session";
import type { User } from "@/lib/types";

export async function NewSellers() {
  await requireRole("admin");
  const users: User[] | null = await getFromServer("/users");

  if (!users) {
    return <p className="mt-8">We could not load the sellers. Please try again later.</p>;
  }

  const sellers = users.filter((user) => user.sellerStatus === "pending");
  if (sellers.length === 0) {
    return <p className="mt-8">No new sellers are waiting.</p>;
  }

  return (
    <div className="mt-8 grid gap-4">
      {sellers.map((seller) => (
        <article key={seller._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
          <div className="min-w-0">
            <h2 className="font-semibold">{seller.name}</h2>
            <p className="break-all text-muted-foreground">{seller.email}</p>
          </div>
          <SellerButtons userId={seller._id} />
        </article>
      ))}
    </div>
  );
}
