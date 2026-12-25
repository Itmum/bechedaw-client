import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
];

const socialLinks = [
  { href: "https://www.facebook.com", label: "Facebook", icon: "/resource/facebook.svg" },
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: "/resource/linkedin.svg" },
  { href: "https://x.com", label: "X", icon: "/resource/x.svg" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-foreground text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        {/* Logo and social links */}
        <div>
          <Link href="/" className="flex items-center gap-2 font-heading text-2xl font-bold">
            <Image src="/resource/logo.svg" alt="" width={32} height={32} />
            Bechedaw
          </Link>
          <p className="mt-3">Buy and sell pre-owned goods in Bangladesh.</p>
          <div className="mt-4 -ml-3 flex">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="rounded-md p-3 hover:bg-white/10">
                <Image src={social.icon} alt={social.label} width={20} height={20} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-lg font-semibold">Links</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-semibold">Contact</h2>
          <a href="mailto:support@bechedaw.com" className="mt-3 block hover:underline">
            support@bechedaw.com
          </a>
          <p className="mt-2">Dhaka, Bangladesh</p>
        </div>
      </div>

      <p className="border-t border-white/20 px-4 py-5 text-center text-sm">© 2026 Bechedaw. All rights reserved.</p>
    </footer>
  );
}
