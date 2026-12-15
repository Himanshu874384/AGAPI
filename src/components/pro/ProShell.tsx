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
    <div className="bg-[#ffffff] min-h-[80vh] py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[40px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-3 space-y-4">
            <div className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#7b7194]">
                Care Partner Portal
              </p>
              <p className="text-[18px] font-bold text-[#0d0c22] truncate">
                {fullName}
              </p>
              <Badge
                variant={
                  verificationStatus === "approved"
                    ? "pro-plus"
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
