"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, UserPlus } from "lucide-react";
import { AgapiLogo } from "@/components/brand/AgapiLogo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityOfResidence, setCityOfResidence] = useState("");
  const [password, setPassword] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!consentAccepted) {
      setError("Please accept the Privacy Policy and Terms & Conditions.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          cityOfResidence,
          password,
          consentAccepted: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to register.");
        setLoading(false);
        return;
      }

      const supabase = createSupabaseBrowserClient();
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (signInErr) {
        router.push("/login");
        return;
      }

      router.push(nextPath.startsWith("/") ? nextPath : "/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-lg rounded-lg border-[#DDD7CA] bg-[#FFFFFF] shadow-[0_8px_28px_rgba(16,46,38,0.06)]">
      <CardHeader className="space-y-3 text-center items-center">
        <AgapiLogo size="md" href="/" />
        <CardTitle className="font-heading text-[24px] text-[#173D32]">Create Your Family Account</CardTitle>
        <CardDescription className="text-[#565E59]">
          Manage profiles for your parents in Kanpur, submit care requests, and
          receive structured visit updates.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleRegister} className="space-y-4">
          {error && (
            <div className="rounded-md border border-[#E4BABA] bg-[#F9EAEA] p-3 text-[13px] text-[#8B2E2A] flex items-start gap-2">
              <AlertCircle className="h-4 w-4 mt-0.5 text-[#8B2E2A] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <FieldLabel htmlFor="reg-name">Your Full Name *</FieldLabel>
            <Input
              id="reg-name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Rohan Mishra"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="reg-email">Email Address *</FieldLabel>
              <Input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <FieldLabel htmlFor="reg-phone">Indian Mobile Number *</FieldLabel>
              <Input
                id="reg-phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="tabular-nums"
              />
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="reg-city">
              City Where You Currently Live (optional)
            </FieldLabel>
            <Input
              id="reg-city"
              value={cityOfResidence}
              onChange={(e) => setCityOfResidence(e.target.value)}
              placeholder="e.g., Kanpur, Bengaluru, London"
            />
          </div>

          <div>
            <FieldLabel htmlFor="reg-password">
              Password (minimum 8 characters) *
            </FieldLabel>
            <Input
              id="reg-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
            />
          </div>

          <label className="flex items-start gap-2.5 text-[12px] text-[#565E59] leading-[18px] cursor-pointer">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#173D32]"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-[#173D32] font-semibold underline">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy-policy"
                className="text-[#173D32] font-semibold underline"
              >
                Privacy Policy
              </Link>
              , and consent to AGAPI processing care coordination details for my
              family.
            </span>
          </label>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full"
          >
            <UserPlus className="h-4 w-4" />
            <span>{loading ? "Creating Account..." : "Create Family Account"}</span>
          </Button>
        </form>

        <p className="mt-5 border-t border-[#DDD7CA] pt-4 text-center text-[13px] text-[#565E59]">
          Already registered?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#173D32] hover:underline"
          >
            Log in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

export default function RegisterPage() {
  return (
    <div className="bg-[#F5F1E8] py-14 px-4 flex min-h-[75vh] items-center justify-center">
      <Suspense fallback={<div className="text-sm text-[#565E59]">Loading...</div>}>
        <RegisterForm />
      </Suspense>
    </div>
  );
}
