"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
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

const SERVICE_CHILD_PATHS = [
  "/services",
  "/elder-care",
  "/elderly-caretaker",
  "/home-nursing",
  "/physiotherapy-at-home",
  "/elderly-companionship",
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [authState, setAuthState] = useState<AuthHeaderState>({
    isAuthenticated: false,
    portalHref: "/dashboard",
    portalLabel: "Dashboard",
  });

  useEffect(() => {
    setServicesMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesMenuOpen(false);
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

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
          portalLabel: "Dashboard",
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
          portalLabel: "Admin",
        });
      } else if (appUser?.role === "care_professional") {
        setAuthState({
          isAuthenticated: true,
          portalHref: "/pro",
          portalLabel: "Partner Portal",
        });
      } else {
        setAuthState({
          isAuthenticated: true,
          portalHref: "/dashboard",
          portalLabel: "Family Dashboard",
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

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    setMobileOpen(false);
    setSearchOpen(false);
    router.push(q ? `/services?q=${encodeURIComponent(q)}` : "/services");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DDD7CA] bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-6 2xl:gap-8 shrink-0">
          <AgapiLogo size="md" />

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 2xl:gap-7"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isServicesGroup =
                item.href === "/services" &&
                SERVICE_CHILD_PATHS.some((p) => pathname.startsWith(p));
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : hasChildren
                  ? isServicesGroup
                  : pathname.startsWith(item.href);

              if (hasChildren && item.children) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesMenuOpen(true)}
                    onMouseLeave={() => setServicesMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                      aria-expanded={servicesMenuOpen}
                      aria-haspopup="true"
                      className={cn(
                        "inline-flex items-center gap-1 text-[13px] 2xl:text-[14px] font-medium whitespace-nowrap transition-colors py-1 cursor-pointer",
                        isActive
                          ? "text-[#173D32] border-b-2 border-[#B69A65]"
                          : "text-[#565E59] hover:text-[#173D32]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-150",
                          servicesMenuOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {servicesMenuOpen && (
                      <div className="absolute left-0 top-full pt-2 w-[320px] z-50">
                        <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-2 shadow-lg">
                          <div className="grid grid-cols-1 gap-0.5">
                            {item.children.map((sub) => {
                              const subActive = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setServicesMenuOpen(false)}
                                  className={cn(
                                    "rounded-md px-3 py-2 transition-colors",
                                    subActive
                                      ? "bg-[#DCE5DA]/60 text-[#173D32]"
                                      : "hover:bg-[#F5F1E8]"
                                  )}
                                >
                                  <p className="text-[13px] font-semibold text-[#173D32]">
                                    {sub.label}
                                  </p>
                                  {sub.description && (
                                    <p className="text-[12px] text-[#565E59] leading-snug mt-0.5">
                                      {sub.description}
                                    </p>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const href =
                item.href === "/membership" && pathname === "/"
                  ? "#membership-plans"
                  : item.href;

              return (
                <Link
                  key={item.href}
                  href={href}
                  className={cn(
                    "text-[13px] 2xl:text-[14px] font-medium whitespace-nowrap transition-colors py-1",
                    isActive
                      ? "text-[#173D32] border-b-2 border-[#B69A65]"
                      : "text-[#565E59] hover:text-[#173D32]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Compact Search Trigger + Auth + Primary CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-expanded={searchOpen}
            aria-label="Search AGAPI services"
            title="Search services"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer",
              searchOpen
                ? "border-[#173D32] bg-[#173D32] text-[#FFFFFF]"
                : "border-[#DDD7CA] bg-[#F5F1E8]/60 text-[#173D32] hover:bg-[#DCE5DA]/60"
            )}
          >
            {searchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>

          {authState.isAuthenticated ? (
            <>
              <Button variant="outline" size="sm" asChild>
                <Link href={authState.portalHref}>
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>{authState.portalLabel}</span>
                </Link>
              </Button>
              <button
                type="button"
                onClick={handleSignOut}
                title="Sign out"
                className="inline-flex h-9 items-center gap-1 px-2 text-[13px] font-medium text-[#565E59] hover:text-[#173D32] cursor-pointer whitespace-nowrap"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign out</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="px-2.5 text-[13px] 2xl:text-[14px] font-medium text-[#282D2A] hover:text-[#173D32] whitespace-nowrap"
            >
              Sign in
            </Link>
          )}

          <Button variant="primary" size="md" asChild>
            <Link href="/book">Book a Service</Link>
          </Button>
        </div>

        {/* Mobile / Tablet Menu Trigger */}
        <div className="flex items-center gap-2 xl:hidden shrink-0">
          <Button variant="primary" size="sm" asChild>
            <Link href="/book">Book a Service</Link>
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DDD7CA] bg-[#FFFFFF] text-[#173D32]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Desktop Search Bar */}
      {searchOpen && (
        <div className="hidden xl:block border-t border-[#DDD7CA] bg-[#F5F1E8]/85 px-4 py-3 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-2xl items-center gap-2.5"
          >
            <div className="flex h-10 flex-1 items-center rounded-md border border-[#C9C1B2] bg-[#FFFFFF] px-3 focus-within:border-[#173D32]">
              <Search className="h-4 w-4 text-[#6E7671] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Home Nursing, Caretaker, Physiotherapy, Companionship..."
                aria-label="Search AGAPI elder care services"
                className="w-full bg-transparent px-2.5 text-[14px] text-[#282D2A] placeholder:text-[#6E7671] focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="md">
              Search
            </Button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDD7CA] bg-[#FFFFFF] px-4 py-5 xl:hidden space-y-4 max-h-[80vh] overflow-y-auto">
          <form
            onSubmit={handleSearch}
            className="flex h-10 w-full items-center rounded-md border border-[#C9C1B2] bg-[#F5F1E8]/50 px-3"
          >
            <Search className="h-4 w-4 text-[#6E7671] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search nursing, caretaker, physio..."
              className="w-full bg-transparent px-2.5 text-[14px] text-[#282D2A] placeholder:text-[#6E7671] focus:outline-none"
            />
          </form>

          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (hasChildren && item.children) {
                return (
                  <div key={item.href} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-expanded={mobileServicesOpen}
                      className={cn(
                        "flex w-full items-center justify-between rounded-md px-3 py-2.5 text-[14px] font-medium transition-colors",
                        isActive
                          ? "bg-[#DCE5DA]/60 text-[#173D32]"
                          : "text-[#282D2A] hover:bg-[#F5F1E8]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          mobileServicesOpen && "rotate-180"
                        )}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="ml-3 flex flex-col space-y-1 border-l border-[#DDD7CA] pl-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                              pathname === sub.href
                                ? "bg-[#DCE5DA]/60 text-[#173D32]"
                                : "text-[#565E59] hover:bg-[#F5F1E8] hover:text-[#173D32]"
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const href =
                item.href === "/membership" && pathname === "/"
                  ? "#membership-plans"
                  : item.href;

              return (
                <Link
                  key={item.href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-[14px] font-medium transition-colors",
                    isActive
                      ? "bg-[#DCE5DA]/60 text-[#173D32]"
                      : "text-[#282D2A] hover:bg-[#F5F1E8]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="grid grid-cols-1 gap-2 border-t border-[#DDD7CA] pt-4">
            {authState.isAuthenticated ? (
              <>
                <Button variant="outline" size="md" asChild>
                  <Link
                    href={authState.portalHref}
                    onClick={() => setMobileOpen(false)}
                  >
                    {authState.portalLabel}
                  </Link>
                </Button>
                <Button variant="subtle" size="md" onClick={handleSignOut}>
                  Sign out
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="md" asChild>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    Sign in
                  </Link>
                </Button>
                <Button variant="subtle" size="md" asChild>
                  <Link href="/register" onClick={() => setMobileOpen(false)}>
                    Register
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
