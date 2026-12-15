"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Menu, Search, X } from "lucide-react";
import { AgapiLogo } from "@/components/brand/AgapiLogo";
import { Button } from "@/components/ui/button";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface AuthHeaderState {
  isAuthenticated: boolean;
  portalHref: string;
  portalLabel: string;
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState("");
  const [headerScope, setHeaderScope] = useState<"services" | "faqs">("services");
  const [authState, setAuthState] = useState<AuthHeaderState>({
    isAuthenticated: false,
    portalHref: "/dashboard",
    portalLabel: "My Dashboard",
  });

  const showHeaderSearch =
    pathname.startsWith("/services") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/faq");

  useEffect(() => {
    let mounted = true;
    const supabase = createSupabaseBrowserClient();

    async function syncUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!mounted) return;
      if (!user) {
        setAuthState({
          isAuthenticated: false,
          portalHref: "/dashboard",
          portalLabel: "My Dashboard",
        });
        return;
      }

      const { data: appUser } = await supabase
        .from("users")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (!mounted) return;
      if (
        appUser?.role === "super_admin" ||
        appUser?.role === "operations_manager"
      ) {
        setAuthState({
          isAuthenticated: true,
          portalHref: "/admin",
          portalLabel: "Admin Panel",
        });
      } else if (appUser?.role === "care_professional") {
        setAuthState({
          isAuthenticated: true,
          portalHref: "/pro",
          portalLabel: "Care Pro Portal",
        });
      } else {
        setAuthState({
          isAuthenticated: true,
          portalHref: "/dashboard",
          portalLabel: "My Dashboard",
        });
      }
    }

    syncUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      syncUser();
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  function handleHeaderSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = headerQuery.trim();
    if (headerScope === "faqs") {
      router.push(q ? `/faq?q=${encodeURIComponent(q)}` : "/faq");
      return;
    }
    router.push(q ? `/services?q=${encodeURIComponent(q)}` : "/services");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e7e7e9] bg-[#ffffff]">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-4 min-w-0">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e7e9] bg-[#ffffff] text-[#0d0c22] lg:hidden shrink-0"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <AgapiLogo size="md" />

          {/* Header Search Well on Interior Discovery Pages */}
          {showHeaderSearch && (
            <form
              onSubmit={handleHeaderSearch}
              className="hidden xl:flex h-[52px] w-[420px] items-center rounded-full bg-[#f3f3f6] pl-5 pr-1.5"
            >
              <input
                type="text"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
                placeholder="What care service are you looking for?"
                aria-label="Search AGAPI care services"
                className="w-full bg-transparent text-[14px] text-[#060318] placeholder:text-[#6e6d7a] focus:outline-none"
              />
              <select
                value={headerScope}
                onChange={(e) =>
                  setHeaderScope(e.target.value as "services" | "faqs")
                }
                aria-label="Search scope"
                className="bg-transparent pr-2 text-[13px] font-semibold text-[#3a3546] focus:outline-none cursor-pointer"
              >
                <option value="services">Services</option>
                <option value="faqs">FAQs</option>
              </select>
              <button
                type="submit"
                aria-label="Search"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ea4c89] text-[#ffffff] hover:bg-[#d93d79] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
          )}

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center"
          >
            {PRIMARY_NAV_ITEMS.filter((i) => i.href !== "/").map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3.5 text-[14px] font-semibold leading-[30px] whitespace-nowrap transition-colors",
                    isActive
                      ? "text-[#ea4c89]"
                      : "text-[#060318] hover:text-[#524b63]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 shrink-0">
          {authState.isAuthenticated ? (
            <>
              <button
                type="button"
                onClick={handleSignOut}
                className="hidden sm:inline-flex items-center gap-1.5 text-[14px] font-bold text-[#060318] hover:text-[#524b63] cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign out</span>
              </button>
              <Link
                href={authState.portalHref}
                className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-full bg-[#0d0c22] px-5 sm:px-6 text-[14px] font-semibold text-[#ffffff] hover:bg-[#3a3546] transition-colors"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{authState.portalLabel}</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="hidden sm:inline-block text-[14px] font-bold text-[#060318] hover:text-[#524b63] whitespace-nowrap"
              >
                Sign up
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 sm:h-12 items-center justify-center rounded-full bg-[#0d0c22] px-6 text-[14px] font-semibold leading-[14px] text-[#ffffff] hover:bg-[#3a3546] transition-colors whitespace-nowrap"
              >
                Log in
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e7e7e9] bg-[#ffffff] px-4 py-5 lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col space-y-1"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors",
                    isActive
                      ? "bg-[#faf9fb] text-[#ea4c89]"
                      : "text-[#060318] hover:bg-[#f3f3f6]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#e7e7e9] pt-4">
            <Button variant="primary" size="lg" asChild>
              <Link href="/book" onClick={() => setMobileOpen(false)}>
                Book a Service
              </Link>
            </Button>
            {authState.isAuthenticated ? (
              <Button variant="outline" size="md" onClick={handleSignOut}>
                Sign out
              </Button>
            ) : (
              <Button variant="outline" size="md" asChild>
                <Link href="/register" onClick={() => setMobileOpen(false)}>
                  Create Family Account
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
