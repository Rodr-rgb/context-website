import type { Metadata } from "next";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "Complete your profile" };

export default function ProfilePage() {
  return (
    <section className="container-x py-12 sm:py-16">
      <p className="eyebrow">Your profile</p>
      <h1 className="headline mt-3 text-5xl sm:text-6xl">Complete your profile</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">This is what companies see when we match you, so tell them who you are and what you make.</p>
      <ProfileForm />
    </section>
  );
}
