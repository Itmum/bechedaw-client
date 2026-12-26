import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Use it at the top of a private part of a page: await requireRole("admin")
export async function requireRole(role: "user" | "seller" | "admin") {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) redirect("/login"); // not logged in
  if (session.user.role !== role) redirect("/unauthorized"); // logged in, but with another role

  return session.user;
}

// Use it when every logged in person can see the page
export async function requireLogin() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) redirect("/login");

  return session.user;
}
