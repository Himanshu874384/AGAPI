"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarCheck,
  CreditCard,
  FileText,
  IndianRupee,
  LayoutDashboard,
  MapPin,
  MessageSquareWarning,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
  { label: "Care Partners", href: "/admin/professionals", icon: ShieldCheck },
  { label: "Customers & Elders", href: "/admin/customers", icon: Users },
  { label: "Services & Pricing", href: "/admin/services", icon: IndianRupee },
  { label: "Service Areas", href: "/admin/service-areas", icon: MapPin },
  { label: "Payments & Refunds", href: "/admin/payments", icon: CreditCard },
  { label: "Complaints & Support", href: "/admin/complaints", icon: MessageSquareWarning },
  { label: "FAQs & Content", href: "/admin/content", icon: FileText },
  { label: "Audit Logs", href: "/admin/audit-logs", icon: Activity },
  { label: "Team & Roles", href: "/admin/team", icon: Users },
] as const;

export function AdminShell({
  fullName,
  adminRole,
  children,
}: {
  fullName: string;
  adminRole: "operations_manager" | "super_admin";
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="bg-[#ffffff] min-h-[82vh] py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[40px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3 space-y-4">
            <div className="rounded-[12px] border border-[#e7e7e9] bg-[#0d0c22] text-[#ffffff] p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#f9ccdd]">
                AGAPI Operations
              </p>
              <p className="text-[18px] font-bold truncate">{fullName}</p>
              <Badge variant="warning">
                {adminRole === "super_admin"
                  ? "SUPER ADMIN"
                  : "OPERATIONS MANAGER"}
              </Badge>
            </div>

            <nav
              aria-label="Admin Navigation"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
            >
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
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
