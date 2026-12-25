import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Register | Bechedaw" };

export default function RegisterPage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-14">
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mt-2 text-muted-foreground">Buy pre-owned goods, or sell your own.</p>
      <RegisterForm />
    </main>
  );
}
