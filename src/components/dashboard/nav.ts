import { LayoutDashboard, Route, Search, Settings, UserRound, Users } from "lucide-react";

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "General", icon: LayoutDashboard },
  { href: "/dashboard/opportunities", label: "Opportunities", icon: Search },
  { href: "/dashboard/journey", label: "My journey", icon: Route },
  { href: "/dashboard/referrals", label: "Referrals", icon: Users },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
] as const;
