"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function ApproveButtons({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function changeStatus(status: "active" | "rejected") {
    setIsLoading(true);
    try {
      const { data } = await authClient.token();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${listingId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data?.token}`,
        },
        body: JSON.stringify({ status }),
      });
      const { message } = await res.json();

      if (!res.ok) {
        toast.error(message);
        return;
      }

      toast.success(message);
      router.refresh(); // get the products again, so the table shows the new status
    } catch {
      toast.error("We could not reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex gap-2">
      <Button size="lg" disabled={isLoading} onClick={() => changeStatus("active")}>
        Approve
      </Button>
      <Button size="lg" variant="outline" disabled={isLoading} onClick={() => changeStatus("rejected")}>
        Reject
      </Button>
    </div>
  );
}
