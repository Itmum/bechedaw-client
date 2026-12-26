"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { sendToServer } from "@/lib/send-to-server";

export function BlockButton({ userId, isBanned }: { userId: string; isBanned: boolean }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);
    try {
      // !isBanned means the opposite: blocked becomes unblocked
      const { message } = await sendToServer(`/users/${userId}/block`, { isBanned: !isBanned }, "PATCH");
      toast.success(message);
      router.refresh(); // get the users again
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button size="lg" variant={isBanned ? "outline" : "destructive"} disabled={isLoading} onClick={handleClick}>
      {isBanned ? "Unblock" : "Block"}
    </Button>
  );
}
