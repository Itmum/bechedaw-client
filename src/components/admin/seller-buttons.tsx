"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { sendToServer } from "@/lib/send-to-server";

export function SellerButtons({ userId }: { userId: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function changeStatus(status: "approved" | "rejected") {
    setIsLoading(true);
    try {
      const { message } = await sendToServer(`/users/${userId}/seller-status`, { status }, "PATCH");
      toast.success(message);
      router.refresh(); // get the sellers again
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex gap-2">
      <Button size="lg" disabled={isLoading} onClick={() => changeStatus("approved")}>
        Approve
      </Button>
      <Button size="lg" variant="outline" disabled={isLoading} onClick={() => changeStatus("rejected")}>
        Reject
      </Button>
    </div>
  );
}
