import type { Metadata } from "next";
import { Send } from "lucide-react";
import { EmptyState } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "Applied | My journey" };

export default function AppliedPage() {
  return (
    <EmptyState
      plain
      icon={<Send className="size-7" aria-hidden="true" />}
      title="Nothing applied yet"
      body="When you apply to an opportunity, it shows up here while the company decides."
      action={{ href: "/dashboard/opportunities", label: "See opportunities" }}
    />
  );
}
