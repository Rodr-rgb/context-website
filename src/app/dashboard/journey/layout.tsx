import { DashHeading } from "@/components/dashboard/ui";
import { JourneyTabs } from "@/components/dashboard/journey-tabs";

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DashHeading title="My journey" intro="Follow every opportunity from the moment you apply to the company's answer." />
      <JourneyTabs />
      {children}
    </>
  );
}
