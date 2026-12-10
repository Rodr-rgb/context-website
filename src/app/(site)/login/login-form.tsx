"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PasswordField } from "@/components/password-field";
import { logIn } from "@/lib/creator-store";

// Frontend-only: the backend will verify the email and password here.
export function LoginForm() {
  const router = useRouter();
  return (
    <form className="mt-10 space-y-5" onSubmit={(e) => {
      e.preventDefault();
      const c = logIn(String(new FormData(e.currentTarget).get("email") ?? ""));
      router.push(c.profileComplete ? "/dashboard" : "/profile");
    }}>
      <div>
        <label htmlFor="email" className="field-label">Email <span className="text-muted">*</span></label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <PasswordField id="password" label="Password" autoComplete="current-password" />
      <div className="flex justify-end">
        <Link href="/contact" className="text-sm font-semibold underline underline-offset-4">Forgot password?</Link>
      </div>
      <button type="submit" className="btn-dark w-full">Log in</button>
      <p className="text-center text-sm text-muted">
        New to CONTEXT? <Link href="/signup" className="font-semibold text-ink underline underline-offset-4">Create an account</Link>
      </p>
    </form>
  );
}
