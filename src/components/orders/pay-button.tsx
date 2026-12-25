"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { sendToServer } from "@/lib/send-to-server";

// For an order that is saved but not paid yet
export function PayButton({ orderId }: { orderId: string }) {
  const [isLoading, setIsLoading] = useState(false);

  async function handlePay() {
    setIsLoading(true);
    try {
      const { url } = await sendToServer("/payments/checkout", { orderId });
      window.location.href = url;
    } catch (error) {
      toast.error((error as Error).message);
      setIsLoading(false);
    }
  }

  return (
    <Button size="lg" disabled={isLoading} onClick={handlePay}>
      Pay now
    </Button>
  );
}
