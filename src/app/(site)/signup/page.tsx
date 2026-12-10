import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = { title: "Join as a creator" };

export default function SignupPage() {
  return (
    <AuthShell image="/images/frame-stripes.jpg" quote="Your content deserves the right audience.">
      <p className="eyebrow">Join CONTEXT</p>
      <h1 className="headline mt-3 text-5xl">Create your creator account</h1>
      <p className="mt-4 text-muted">You&apos;ll complete your profile next, so we can match you with the right companies.</p>
      <SignupForm />
    </AuthShell>
  );
}
