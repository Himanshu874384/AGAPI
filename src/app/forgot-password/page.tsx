"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { AgapiLogo } from "@/components/brand/AgapiLogo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: `${window.location.origin}/login`,
        }
      );
      if (resetError) {
        setError(resetError.message);
      } else {
        setSent(true);
      }
    } catch {
      setError("Unable to send reset email right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#F5F1E8] py-14 px-4 flex min-h-[70vh] items-center justify-center">
      <Card className="w-full max-w-md rounded-lg border-[#DDD7CA] bg-[#FFFFFF] shadow-[0_8px_28px_rgba(16,46,38,0.06)]">
        <CardHeader className="space-y-3 text-center items-center">
          <AgapiLogo size="md" href="/" />
          <CardTitle className="font-heading text-[24px] text-[#173D32]">Reset Password</CardTitle>
          <CardDescription className="text-[#565E59]">
            Enter the email address linked to your AGAPI account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {sent ? (
            <div className="rounded-md border border-[#C5D4C1] bg-[#DCE5DA]/60 p-4 text-[13px] text-[#282D2A] space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#173D32]">
                <CheckCircle2 className="h-4 w-4 text-[#173D32]" />
                <span>Reset link sent</span>
              </div>
              <p className="text-[#565E59]">
                If an account matches {email}, a password reset link has been
                sent to your inbox.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-md border border-[#E4BABA] bg-[#F9EAEA] p-3 text-[13px] text-[#8B2E2A] flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-[#8B2E2A] shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <div>
                <FieldLabel htmlFor="reset-email">Email Address</FieldLabel>
                <Input
                  id="reset-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="w-full"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>
          )}
          <div className="mt-5 text-center text-[13px]">
            <Link
              href="/login"
              className="text-[#173D32] font-semibold hover:underline"
            >
              Back to Log in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
