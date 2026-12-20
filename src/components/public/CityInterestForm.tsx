"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, BellPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldLabel, Input } from "@/components/ui/input";

interface CityInterestFormProps {
  requestedLocation: string;
  compact?: boolean;
}

export function CityInterestForm({
  requestedLocation,
  compact = false,
}: CityInterestFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityInput, setCityInput] = useState(requestedLocation);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const target = cityInput.trim() || requestedLocation || "Unspecified Indian city";
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          requestType: "general_query",
          message: `[City Expansion Interest] Family requested AGAPI elder-care availability in: ${target}. Please notify when operations launch.`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to record your request.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-md border border-[#C6D3C3] bg-[#DCE5DA]/60 p-4 text-[13px] text-[#173D32] flex items-start gap-2.5">
        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
        <span>
          Thank you. Your interest for{" "}
          <strong>{cityInput || requestedLocation}</strong> has been noted by our
          expansion team.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-lg border border-[#DDD7CA] bg-[#F5F1E8]/60 ${
        compact ? "p-4" : "p-5"
      } space-y-3`}
    >
      <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7A6336]">
        <BellPlus className="h-3.5 w-3.5" />
        <span>Request Future City Availability</span>
      </div>

      {error && (
        <div className="rounded-md border border-[#E4BABA] bg-[#F9EAEA] p-2.5 text-[12px] text-[#8B2E2A] flex items-center gap-2">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="waitlist-name">Your Name *</FieldLabel>
          <Input
            id="waitlist-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
          />
        </div>
        <div>
          <FieldLabel htmlFor="waitlist-phone">Mobile Number *</FieldLabel>
          <Input
            id="waitlist-phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit Indian mobile"
            className="tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="waitlist-city">City / PIN Code *</FieldLabel>
          <Input
            id="waitlist-city"
            required
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="e.g., Lucknow, Delhi NCR, Bengaluru"
          />
        </div>
        <div>
          <FieldLabel htmlFor="waitlist-email">Email (optional)</FieldLabel>
          <Input
            id="waitlist-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <Button type="submit" variant="primary" size="sm" disabled={loading}>
        {loading ? "Submitting..." : "Notify Me When Available"}
      </Button>
    </form>
  );
}
