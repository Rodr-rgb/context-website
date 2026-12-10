import type { Metadata } from "next";
import { Search } from "lucide-react";
import { DashHeading, EmptyState } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "Opportunities" };

export default function OpportunitiesPage() {
  return (
    <>
      <DashHeading title="Opportunities" intro="Companies whose briefs match your profile will show up here." />
      <EmptyState
        icon={<Search className="size-7" aria-hidden="true" />}
        title="No opportunities yet"
        body="When a company's brief fits your niche, style and audience, we'll add it here and let you know."
        action={{ href: "/dashboard/profile", label: "Check your profile" }}
      />
    </>
  );
}
