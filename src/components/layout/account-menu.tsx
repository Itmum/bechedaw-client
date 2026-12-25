"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";

// Every role has its own links
const roleLinks: Record<string, { href: string; label: string }[]> = {
  user: [{ href: "/dashboard/user/orders", label: "My Orders" }],
  seller: [
    { href: "/dashboard/seller/listings/create", label: "Add Product" },
    { href: "/dashboard/seller/sales", label: "My Sales" },
    { href: "/dashboard/user/orders", label: "My Orders" },
  ],
  admin: [{ href: "/dashboard/admin/listings", label: "Manage Listings" }],
};

export function AccountMenu() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession(); // who is logged in?

  // We don't know yet: show a grey circle
  if (isPending) {
    return <div className="size-9 animate-pulse rounded-full bg-muted" />;
  }

  // Nobody is logged in
  if (!session) {
    return (
      <div className="flex gap-2">
        <Link href="/login" className={buttonVariants({ variant: "ghost", size: "lg" })}>
          Login
        </Link>
        <Link href="/register" className={buttonVariants({ size: "lg" })}>
          Register
        </Link>
      </div>
    );
  }

  const { name, email, role } = session.user;
  const links = roleLinks[role ?? "user"] ?? [];

  async function handleLogout() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error("We could not log you out. Please try again.");
      return;
    }
    toast.success("You are logged out");
    router.push("/");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="size-9 cursor-pointer rounded-full bg-tag font-heading font-bold uppercase"
      >
        {name[0]}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <p className="truncate text-base font-semibold text-foreground">{name}</p>
            <p className="truncate">{email}</p>
            <p className="capitalize">{role}</p>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {links.map((link) => (
          <DropdownMenuItem key={link.href} render={<Link href={link.href} />}>
            {link.label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
