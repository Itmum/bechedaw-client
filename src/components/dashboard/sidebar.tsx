"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { roleLinks } from "@/lib/role-links";

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const links = roleLinks[session?.user.role ?? ""] ?? []; // no links before we know the role

  return (
    <aside className="border-b px-4 py-3 lg:w-56 lg:shrink-0 lg:border-r lg:border-b-0 lg:py-14">
      <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`rounded-md px-3 py-2 font-medium whitespace-nowrap hover:bg-muted ${pathname === link.href ? "bg-muted text-primary" : ""}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
