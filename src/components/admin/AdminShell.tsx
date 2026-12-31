"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarCheck,
  CreditCard,
  FileText,
  IndianRupee,
  Layers,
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
  { label: "Membership Plans", href: "/admin/membership", icon: Layers },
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
    <div className="bg-[#F5F1E8] min-h-[82vh] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3 space-y-4">
            <div className="rounded-lg border border-[#B69A65]/40 bg-[#102E26] text-[#F5F1E8] p-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69A65]">
                AGAPI Operations
              </p>
              <p className="font-heading text-[18px] font-semibold truncate">
                {fullName}
              </p>
              <Badge variant="gold">
                {adminRole === "super_admin"
                  ? "Super Admin"
                  : "Operations Manager"}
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
