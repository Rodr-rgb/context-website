import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { EmptyState } from "@/components/dashboard/ui";

export const metadata: Metadata = { title: "Accepted | My journey" };

export default function AcceptedPage() {
  return (
    <EmptyState
      plain
      icon={<CheckCircle2 className="size-7" aria-hidden="true" />}
      title="No accepted applications yet"
      body="Once a company accepts you, we'll introduce you both and it will appear here."
    />
  );
}
