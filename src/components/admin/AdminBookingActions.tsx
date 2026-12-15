"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";

interface ApprovedProOption {
  id: string;
  full_name: string;
  service_category: string;
  qualifications: string;
}

export function AdminBookingActions({
  bookingId,
  currentStatus,
  approvedPros,
}: {
  bookingId: string;
  currentStatus: string;
  approvedPros: ApprovedProOption[];
}) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [selectedProId, setSelectedProId] = useState(approvedPros[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function updateStatus(status: string) {
    setError(null);
    setFeedback(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update_status", status, note }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to update booking status.");
        return;
      }
      setFeedback(`Booking updated to ${status}.`);
      setNote("");
      router.refresh();
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  async function assignProfessional() {
    if (!selectedProId) return;
    setError(null);
    setFeedback(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "assign_professional",
          professionalId: selectedProId,
          note,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to assign professional.");
        return;
      }
      setFeedback("Verified care professional assigned.");
      setNote("");
      router.refresh();
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Operations Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {error && (
          <div className="rounded-lg border border-[#f9ccdd] bg-[#fdedf3] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {feedback && (
          <div className="rounded-lg border border-[#d8d6d5] bg-[#faf9fb] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        <div>
          <FieldLabel htmlFor="adm-note">Coordinator Note (optional)</FieldLabel>
          <Input
            id="adm-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Reason for confirmation, rejection, or assignment note"
          />
        </div>

        <div className="flex flex-wrap gap-2.5">
          {currentStatus === "requested" && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => updateStatus("under_review")}
            >
              Mark Under Review
            </Button>
          )}
          {["requested", "under_review"].includes(currentStatus) && (
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={busy}
              onClick={() => updateStatus("confirmed")}
            >
              Confirm Booking
            </Button>
          )}
          {!["completed", "cancelled", "rejected"].includes(currentStatus) && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              onClick={() => updateStatus("rejected")}
            >
              Reject Request
            </Button>
          )}
          {currentStatus === "in_progress" && (
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={busy}
              onClick={() => updateStatus("completed")}
            >
              Mark Completed
            </Button>
          )}
        </div>

        <div className="border-t border-[#e7e7e9] pt-4 space-y-3">
          <FieldLabel htmlFor="assign-pro">
            Assign Admin-Approved Care Professional
          </FieldLabel>
          {approvedPros.length === 0 ? (
            <p className="text-xs text-[#3a3546]">
              No approved care professionals available yet. Approve an applicant
              under Care Partners first.
            </p>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                id="assign-pro"
                value={selectedProId}
                onChange={(e) => setSelectedProId(e.target.value)}
                className="flex h-11 flex-1 rounded-lg border border-[#e7e7e9] bg-[#FFFFFF] px-3 text-sm text-[#0d0c22]"
              >
                {approvedPros.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.full_name} ({p.service_category} · {p.qualifications})
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="primary"
                disabled={busy}
                onClick={assignProfessional}
              >
                Assign Professional
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
