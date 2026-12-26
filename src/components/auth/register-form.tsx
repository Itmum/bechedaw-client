"use client";

import Link from "next/link";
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
    const name = String(form.get("name")).trim();
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const role = String(form.get("role"));

    const problem = checkPassword(password);
    setPasswordError(problem);
    if (problem) return;

    setIsLoading(true);
    try {
      const { error } = await authClient.signUp.email({ name, email, password, role });
      if (error) {
        toast.error(error.message || "We could not create your account");
        return;
      }

      toast.success("Your account is ready");
      router.push("/");
    } catch {
      toast.error("Please check your internet and try again."); // no answer from the server
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <fieldset>
        <legend className="text-sm font-medium">What do you want to do?</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 has-checked:border-primary has-checked:bg-primary/5">
            <input type="radio" name="role" value="user" defaultChecked className="accent-primary" />I want to buy
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 has-checked:border-primary has-checked:bg-primary/5">
            <input type="radio" name="role" value="seller" className="accent-primary" />I want to sell
          </label>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">An admin checks every new seller.</p>
      </fieldset>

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

      <p className="text-center">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
