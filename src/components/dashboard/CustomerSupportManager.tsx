"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";

export function CustomerSupportManager({
  bookings,
}: {
  bookings: { id: string; reference_id: string }[];
}) {
  const router = useRouter();
  const [bookingId, setBookingId] = useState("");
  const [category, setCategory] = useState("Schedule / Punctuality");
  const [severity, setSeverity] = useState("medium");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setSaving(true);

    try {
      const res = await fetch("/api/customer/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: bookingId || undefined,
          category,
          severity,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to log ticket.");
        return;
      }
      setSaved(true);
      setDescription("");
      router.refresh();
    } catch {
      setError("Failed to submit support ticket.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Raise a Support Ticket or Complaint</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-[#E4BABA] bg-[#F9EAEA] p-3 text-sm text-[#173D32] flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {saved && (
            <div className="rounded-lg border border-[#C9C1B2] bg-[#F5F1E8] p-3 text-sm text-[#173D32] flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Ticket logged. Our operations team will review and respond.</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <FieldLabel htmlFor="c-booking">Related Booking (optional)</FieldLabel>
              <select
                id="c-booking"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                className="flex h-11 w-full rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-3 text-sm text-[#173D32]"
              >
                <option value="">General Support</option>
                {bookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.reference_id}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="c-cat">Category</FieldLabel>
              <Input
                id="c-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div>
              <FieldLabel htmlFor="c-sev">Urgency</FieldLabel>
              <select
                id="c-sev"
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="flex h-11 w-full rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-3 text-sm text-[#173D32]"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <FieldLabel htmlFor="c-desc">Description *</FieldLabel>
            <Textarea
              id="c-desc"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share details of your concern or request..."
            />
          </div>

          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? "Submitting..." : "Submit Ticket"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
