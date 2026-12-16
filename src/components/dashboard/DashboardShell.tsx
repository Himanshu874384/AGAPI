"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellRing,
  CalendarCheck,
  CreditCard,
  Headphones,
  LayoutDashboard,
  MapPin,
  User,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DASHBOARD_NAV = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Elderly Profiles", href: "/dashboard/elders", icon: Users },
  { label: "Saved Addresses", href: "/dashboard/addresses", icon: MapPin },
  { label: "My Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
  { label: "Care Updates", href: "/dashboard/updates", icon: BellRing },
  { label: "Payments", href: "/dashboard/payments", icon: CreditCard },
  { label: "Support", href: "/dashboard/support", icon: Headphones },
  { label: "Profile", href: "/dashboard/profile", icon: User },
] as const;

export function DashboardShell({
  fullName,
  children,
}: {
  fullName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="bg-[#F5F1E8] min-h-[80vh] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3 space-y-4">
            <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-4 space-y-1 agapi-card-shadow">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                Family Account
              </p>
              <p className="font-heading text-[18px] font-semibold text-[#173D32] truncate">
                {fullName}
              </p>
            </div>

            <nav
              aria-label="Customer Dashboard Navigation"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
            >
              {DASHBOARD_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-2.5 rounded-md px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors",
                      active
                        ? "bg-[#173D32] text-[#FFFFFF]"
                        : "bg-[#FFFFFF] border border-[#DDD7CA] text-[#282D2A] hover:bg-[#DCE5DA]/50 hover:text-[#173D32]"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
