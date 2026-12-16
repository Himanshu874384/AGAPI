"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Lock } from "lucide-react";
import { AgapiLogo } from "@/components/brand/AgapiLogo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (authError || !data.user) {
        setError(authError?.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      if (nextPath && nextPath.startsWith("/")) {
        router.push(nextPath);
        router.refresh();
        return;
      }

      const { data: appUser } = await supabase
        .from("users")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();

      if (
        appUser?.role === "super_admin" ||
        appUser?.role === "operations_manager"
      ) {
        router.push("/admin");
      } else if (appUser?.role === "care_professional") {
        router.push("/pro");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md rounded-lg border-[#DDD7CA] bg-[#FFFFFF] shadow-[0_8px_28px_rgba(16,46,38,0.06)]">
      <CardHeader className="space-y-3 text-center items-center">
        <AgapiLogo size="md" href="/" />
        <CardTitle className="font-heading text-[24px] text-[#173D32]">Welcome back</CardTitle>
        <CardDescription className="text-[#565E59]">
          Sign in to manage your parents&apos; care profiles, bookings, and
          updates.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="rounded-md border border-[#E4BABA] bg-[#F9EAEA] p-3 text-[13px] text-[#8B2E2A] flex items-start gap-2">
              <AlertCircle className="h-4 w-4 mt-0.5 text-[#8B2E2A] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <FieldLabel htmlFor="login-email">Email Address</FieldLabel>
            <Input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <FieldLabel htmlFor="login-password" className="mb-0">
                Password
              </FieldLabel>
              <Link
                href="/forgot-password"
                className="text-[12px] font-medium text-[#565E59] hover:text-[#173D32]"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="login-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? "Signing in..." : "Log in"}</span>
          </Button>
        </form>

        <div className="mt-6 border-t border-[#DDD7CA] pt-5 text-center text-[13px] text-[#565E59] space-y-2">
          <p>
            New to AGAPI?{" "}
            <Link
              href={
                nextPath
                  ? `/register?next=${encodeURIComponent(nextPath)}`
                  : "/register"
              }
              className="font-semibold text-[#173D32] hover:underline"
            >
              Sign up
            </Link>
          </p>
          <p className="text-[12px] text-[#6E7671]">
            Applying as a nurse, physio, or companion?{" "}
            <Link href="/pro/apply" className="text-[#173D32] font-semibold underline">
              Apply here
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-[#F5F1E8] py-14 px-4 flex min-h-[75vh] items-center justify-center">
      <Suspense fallback={<div className="text-sm text-[#565E59]">Loading...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
