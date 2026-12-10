import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell image="/images/creator-ringlight.jpg" quote="Welcome back to the pack.">
      <p className="eyebrow">Welcome back</p>
      <h1 className="headline mt-3 text-5xl">Log in to CONTEXT</h1>
      <p className="mt-4 text-muted">Update your profile and see your matches.</p>
      <LoginForm />
    </AuthShell>
  );
}
