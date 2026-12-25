"use client";

import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export function AddressForm({ listingId, name }: { listingId: string; name: string }) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = Object.fromEntries(new FormData(event.currentTarget));

    setIsLoading(true);
    try {
      const { data } = await authClient.token();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data?.token}`,
        },
        body: JSON.stringify({ ...address, listingId }),
      });
      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      toast.success("Your order is saved");
    } catch {
      toast.error("We could not reach the server. Please try again.");
    } finally {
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
        {isLoading ? "Please wait..." : "Continue"}
      </Button>
    </form>
  );
}
