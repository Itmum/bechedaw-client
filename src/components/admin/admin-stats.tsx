import { CategoryChart } from "@/components/admin/category-chart";
import { getFromServer } from "@/lib/get-from-server";
import { requireRole } from "@/lib/session";
import type { Stats } from "@/lib/types";

export async function AdminStats() {
  await requireRole("admin");
  const stats: Stats | null = await getFromServer("/stats/admin");

  if (!stats) {
    return <p className="mt-8">We could not load the numbers. Please try again later.</p>;
  }

  const cards = [
    { label: "Users", value: stats.users.toLocaleString("en-US") },
    { label: "Active products", value: stats.products.toLocaleString("en-US") },
    { label: "Paid orders", value: stats.orders.toLocaleString("en-US") },
    { label: "Total sales", value: `৳${stats.money.toLocaleString("en-US")}` },
  ];

  return (
    <>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border p-5">
            <p className="text-muted-foreground">{card.label}</p>
            <p className="mt-1 font-heading text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <CategoryChart categories={stats.categories} />
    </>
  );
}
