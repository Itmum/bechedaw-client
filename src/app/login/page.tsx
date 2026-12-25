import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Login | Bechedaw" };

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-14">
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mt-2 text-muted-foreground">Log in to your Bechedaw account.</p>
      <LoginForm />
    </main>
  );
}
