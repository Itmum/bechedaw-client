"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname(); // the page that is open now, for example "/about"
  const [isOpen, setIsOpen] = useState(false); // is the phone menu open?

  // The same links are used in the big menu and in the phone menu
  const links = navLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setIsOpen(false)}
      aria-current={pathname === link.href ? "page" : undefined}
      className={`rounded-md px-3 py-2 font-medium hover:bg-muted ${pathname === link.href ? "text-primary" : ""}`}
    >
      {link.label}
    </Link>
  ));

  const loginButtons = (
    <>
      <Link href="/login" onClick={() => setIsOpen(false)} className={buttonVariants({ variant: "ghost", size: "lg" })}>
        Login
      </Link>
      <Link href="/register" onClick={() => setIsOpen(false)} className={buttonVariants({ size: "lg" })}>
        Register
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-heading text-2xl font-bold">
          <Image src="/resource/logo.svg" alt="" width={32} height={32} />
          Bechedaw
        </Link>

        {/* Big screens */}
        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {links}
        </nav>
        <div className="hidden gap-2 lg:flex">{loginButtons}</div>

        {/* Phones and tablets */}
        <Button
          variant="ghost"
          size="icon-lg"
          className="lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>

      {isOpen && (
        <nav aria-label="Phone menu" className="grid gap-1 border-t px-4 py-3 lg:hidden">
          {links}
          <div className="mt-2 grid grid-cols-2 gap-2">{loginButtons}</div>
        </nav>
      )}
    </header>
  );
}
