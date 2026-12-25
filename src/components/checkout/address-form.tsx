"use client";

import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendToServer } from "@/lib/send-to-server";

export function AddressForm({ listingId, name }: { listingId: string; name: string }) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = Object.fromEntries(new FormData(event.currentTarget));

    setIsLoading(true);
    try {
      // 1. Save the order. 2. Ask for the payment page. 3. Go to the payment page.
      const order = await sendToServer("/orders", { ...address, listingId });
      const payment = await sendToServer("/payments/checkout", { orderId: order.id });
      window.location.href = payment.url;
    } catch (error) {
      toast.error((error as Error).message);
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <h2 className="text-xl font-semibold">Delivery address</h2>

      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" defaultValue={name} required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" type="tel" placeholder="01712345678" required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" name="address" placeholder="House 5, Road 2, Mirpur" required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="city">City</Label>
        <Input id="city" name="city" placeholder="Dhaka" required className="h-11" />
      </div>

      <Button type="submit" disabled={isLoading} className="h-12 text-base">
        {isLoading ? "Please wait..." : "Continue to payment"}
      </Button>
    </form>
  );
}
