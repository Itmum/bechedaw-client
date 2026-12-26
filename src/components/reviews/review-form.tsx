"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendToServer } from "@/lib/send-to-server";

export function ReviewForm({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const review = Object.fromEntries(new FormData(event.currentTarget));

    setIsLoading(true);
    try {
      const { message } = await sendToServer("/reviews", { ...review, orderId });
      toast.success(message);
      router.push("/dashboard/user/orders");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="rating">Rating</Label>
        <select id="rating" name="rating" className="h-11 rounded-lg border bg-background px-3">
          <option value="5">5 - Very good</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Okay</option>
          <option value="2">2 - Bad</option>
          <option value="1">1 - Very bad</option>
        </select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="comment">Comment</Label>
        <Textarea id="comment" name="comment" rows={5} maxLength={500} required />
      </div>

      <Button type="submit" disabled={isLoading} className="h-12 text-base">
        {isLoading ? "Sending..." : "Send review"}
      </Button>
    </form>
  );
}
