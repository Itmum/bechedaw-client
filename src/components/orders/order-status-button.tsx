"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { sendToServer } from "@/lib/send-to-server";

type Props = { orderId: string; status: "shipped" | "delivered"; text: string };

// The seller uses it for "shipped" and the buyer uses it for "delivered"
export function OrderStatusButton({ orderId, status, text }: Props) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function changeStatus() {
    setIsLoading(true);
    try {
      const { message } = await sendToServer(`/orders/${orderId}/status`, { status }, "PATCH");
      toast.success(message);
      router.refresh(); // get the orders again
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button size="lg" disabled={isLoading} onClick={changeStatus}>
      {text}
    </Button>
  );
}
