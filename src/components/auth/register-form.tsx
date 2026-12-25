"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

// Gives an error text, or "" when the password is good
function checkPassword(password: string) {
  if (password.length < 6) return "Use at least 6 characters";
  if (!/[A-Z]/.test(password)) return "Add one big letter (A-Z)";
  if (!/[a-z]/.test(password)) return "Add one small letter (a-z)";
  return "";
}

export function RegisterForm() {
  const router = useRouter();
  const [passwordError, setPasswordError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault(); // don't reload the page

    // Read the inputs by their name
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const password = String(form.get("password"));

    // Stop here if the password is too weak
    const problem = checkPassword(password);
    setPasswordError(problem);
    if (problem) return;

    // Ask Better Auth to create the account
    setIsLoading(true);
    const { error } = await authClient.signUp.email({ name, email, password, role: "user" });
    setIsLoading(false);

    if (error) {
      toast.error(error.message || "We could not create your account");
      return;
    }

    toast.success("Your account is ready");
    router.push("/");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" autoComplete="name" required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required className="h-11" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={passwordError !== ""}
          aria-describedby="password-help"
          className="h-11"
        />
        <p id="password-help" className={`text-sm ${passwordError ? "text-destructive" : "text-muted-foreground"}`}>
          {passwordError || "At least 6 characters, with one big and one small letter."}
        </p>
      </div>

      <Button type="submit" disabled={isLoading} className="h-12 text-base">
        {isLoading ? "Creating account..." : "Register"}
      </Button>
    </form>
  );
}
