import { Suspense } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";

// This frame is around every page that starts with /dashboard
export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <div className="mx-auto w-full max-w-7xl lg:flex">
      <Suspense fallback={<div className="lg:w-56" />}>
        <Sidebar />
      </Suspense>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
