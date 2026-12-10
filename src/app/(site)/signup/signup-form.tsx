"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PasswordField } from "@/components/password-field";
import { signUp } from "@/lib/creator-store";

// Frontend-only: the account is kept in this browser for now. The backend will create real accounts here.
export function SignupForm() {
  const router = useRouter();
  return (
    <form className="mt-10 space-y-5" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      signUp(String(f.get("name") ?? ""), String(f.get("email") ?? ""));
      router.push("/profile");
    }}>
      <div>
        <label htmlFor="name" className="field-label">Full name <span className="text-muted">*</span></label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="email" className="field-label">Email <span className="text-muted">*</span></label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <PasswordField id="password" label="Password" autoComplete="new-password" help="At least 8 characters." />
      <label className="flex gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-ink" />
        I agree to the CONTEXT terms and privacy policy.
      </label>
      <button type="submit" className="btn-dark w-full">Create account</button>
      <p className="text-center text-sm text-muted">
        Already have an account? <Link href="/login" className="font-semibold text-ink underline underline-offset-4">Log in</Link>
      </p>
    </form>
  );
}
