"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ClipboardCheck,
  IndianRupee,
  LayoutDashboard,
  ShieldCheck,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { VerificationStatus } from "@/types/domain";

const PRO_NAV = [
  { label: "Overview", href: "/pro", icon: LayoutDashboard },
  { label: "Assignments", href: "/pro/assignments", icon: Briefcase },
  { label: "Earnings", href: "/pro/earnings", icon: IndianRupee },
  { label: "Verification Status", href: "/pro/status", icon: ShieldCheck },
  { label: "Profile", href: "/pro/profile", icon: User },
] as const;

export function ProShell({
  fullName,
  verificationStatus,
  children,
}: {
  fullName: string;
  verificationStatus: VerificationStatus;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="bg-[#F5F1E8] min-h-[80vh] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3 space-y-4">
            <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-4 space-y-2 agapi-card-shadow">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
                Care Partner Portal
              </p>
              <p className="font-heading text-[18px] font-semibold text-[#173D32] truncate">
                {fullName}
              </p>
              <Badge
                variant={
                  verificationStatus === "approved"
                    ? "success"
                    : verificationStatus === "rejected" ||
                        verificationStatus === "suspended"
                      ? "error"
                      : "warning"
                }
              >
                <ClipboardCheck className="h-3 w-3" />
                <span>{verificationStatus.replace("_", " ")}</span>
              </Badge>
            </div>

            <nav
              aria-label="Care Professional Navigation"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0"
            >
              {PRO_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/pro"
                    ? pathname === "/pro"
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
