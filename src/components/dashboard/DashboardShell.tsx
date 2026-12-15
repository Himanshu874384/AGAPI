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
    <div className="bg-[#ffffff] min-h-[80vh] py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[40px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3 space-y-4">
            <div className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#7b7194]">
                Family Account
              </p>
              <p className="text-[18px] font-bold text-[#0d0c22] truncate">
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
                      "inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors",
                      active
                        ? "bg-[#0d0c22] text-[#ffffff]"
                        : "bg-[#ffffff] border border-[#e7e7e9] text-[#524b63] hover:bg-[#faf9fb] hover:text-[#0d0c22]"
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
