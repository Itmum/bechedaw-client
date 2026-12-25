import type { Metadata } from "next";
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Font for headings
const headingFont = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Font for all other text. It also has Bangla letters.
const textFont = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bechedaw",
  description: "Buy and sell pre-owned goods in Bangladesh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${textFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* The navbar needs the page address, so Next.js wants Suspense around it */}
        <Suspense fallback={<div className="h-16 border-b" />}>
          <Navbar />
        </Suspense>
        {children}
        <Footer />
        <Toaster theme="light" position="top-center" />
      </body>
    </html>
  );
}
