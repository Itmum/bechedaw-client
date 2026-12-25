import { requireRole } from "@/lib/session";

export async function AdminListings() {
  await requireRole("admin");

  return <p className="mt-8">Hello admin! The products will be here.</p>;
}
