import type { Metadata } from "next";
import { XCircle } from "lucide-react";
import { EmptyState } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "Denied | My journey" };

export default function DeniedPage() {
  return (
    <EmptyState
      plain
      icon={<XCircle className="size-7" aria-hidden="true" />}
      title="Nothing here, and that's fine"
      body="If a company goes with someone else, the application moves here. It's never about your worth, just the fit for that brief."
      action={{ href: "/dashboard/opportunities", label: "See opportunities" }}
    />
  );
}
