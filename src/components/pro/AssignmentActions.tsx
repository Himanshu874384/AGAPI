"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Clock, FileUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input, Textarea } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AssignmentActions({
  assignmentId,
  assignmentStatus,
  hasCheckedIn,
  hasCheckedOut,
  authUserId,
}: {
  assignmentId: string;
  assignmentStatus: string;
  hasCheckedIn: boolean;
  hasCheckedOut: boolean;
  authUserId: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [visitNote, setVisitNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Family Care Update form state
  const [completionStatus, setCompletionStatus] = useState("completed");
  const [observations, setObservations] = useState("");
  const [activitiesRaw, setActivitiesRaw] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [attachmentPaths, setAttachmentPaths] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [updateSaved, setUpdateSaved] = useState(false);

  async function handleRespond(decision: "accepted" | "declined") {
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/pro/assignments/${assignmentId}/respond`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to update assignment.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error.");
    } finally {
      setBusy(false);
    }
  }

  async function handleCheckInOut(action: "check_in" | "check_out") {
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/pro/assignments/${assignmentId}/checkin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, note: visitNote || undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to log time.");
        return;
      }
      setVisitNote("");
      router.refresh();
    } catch {
      setError("Failed to record check-in/out.");
    } finally {
      setBusy(false);
    }
  }

  async function handleAttachmentUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `${authUserId}/${Date.now()}-${safeName}`;
      const { error: uploadErr } = await supabase.storage
        .from("care-updates")
        .upload(storagePath, file, { upsert: false });
      if (uploadErr) {
        setError("Failed to upload attachment.");
        return;
      }
      setAttachmentPaths((prev) => [...prev, storagePath]);
    } catch {
      setError("Attachment upload error.");
    } finally {
      setUploading(false);
    }
  }

  async function handlePostUpdate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setUpdateSaved(false);
    setBusy(true);
    try {
      const familyActivities = activitiesRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch(`/api/pro/assignments/${assignmentId}/updates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completionStatus,
          observations,
          familyActivities,
          followUpRecommendations: followUp || undefined,
          attachmentPaths,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit care update.");
        return;
      }
      setUpdateSaved(true);
      setObservations("");
      setActivitiesRaw("");
      setFollowUp("");
      setAttachmentPaths([]);
      router.refresh();
    } catch {
      setError("Failed to post family care update.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-lg border border-[#f9ccdd] bg-[#fdedf3] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Assignment Response & Check-In/Out */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-[#0d0c22]">
            <Clock className="h-5 w-5" />
            <CardTitle className="text-2xl">Visit Execution &amp; Attendance</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {assignmentStatus === "assigned" && (
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                variant="primary"
                disabled={busy}
                onClick={() => handleRespond("accepted")}
              >
                Accept Assignment
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => handleRespond("declined")}
              >
                Decline
              </Button>
            </div>
          )}

          {(assignmentStatus === "assigned" ||
            assignmentStatus === "accepted" ||
            assignmentStatus === "completed") && (
            <div className="space-y-3">
              <div>
                <FieldLabel htmlFor="visit-note">
                  Arrival / Departure Note (optional)
                </FieldLabel>
                <Input
                  id="visit-note"
                  value={visitNote}
                  onChange={(e) => setVisitNote(e.target.value)}
                  placeholder="e.g., Arrived on time; vitals checked calmly"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                {!hasCheckedIn && (
                  <Button
                    type="button"
                    variant="primary"
                    disabled={busy}
                    onClick={() => handleCheckInOut("check_in")}
                  >
                    Check In Now
                  </Button>
                )}
                {hasCheckedIn && !hasCheckedOut && (
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={busy}
                    onClick={() => handleCheckInOut("check_out")}
                  >
                    Check Out &amp; Complete Visit
                  </Button>
                )}
                {hasCheckedOut && (
                  <Badge variant="success">Check-in &amp; Check-out completed</Badge>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Family Care Update Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Submit Family Care Update</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePostUpdate} className="space-y-4">
            {updateSaved && (
              <div className="rounded-lg border border-[#d8d6d5] bg-[#faf9fb] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Family care update published to the family dashboard.</span>
              </div>
            )}

            <div>
              <FieldLabel htmlFor="upd-status">Completion Status</FieldLabel>
              <select
                id="upd-status"
                value={completionStatus}
                onChange={(e) => setCompletionStatus(e.target.value)}
                className="flex h-11 w-full rounded-lg border border-[#e7e7e9] bg-[#FFFFFF] px-3 text-sm text-[#0d0c22]"
              >
                <option value="completed">Completed smoothly</option>
                <option value="partial">Partially completed</option>
                <option value="follow_up_needed">Follow-up recommended</option>
              </select>
            </div>

            <div>
              <FieldLabel htmlFor="upd-obs">
                General Service Observations *
              </FieldLabel>
              <Textarea
                id="upd-obs"
                required
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Share clear, reassuring observations for the family (e.g., vitals stable, mobility exercises completed comfortably, walked 15 minutes)..."
              />
            </div>

            <div>
              <FieldLabel htmlFor="upd-act">
                Family-Approved Activities (comma separated)
              </FieldLabel>
              <Input
                id="upd-act"
                value={activitiesRaw}
                onChange={(e) => setActivitiesRaw(e.target.value)}
                placeholder="e.g., BP & SpO2 check, Morning walk, Video call with son"
              />
            </div>

            <div>
              <FieldLabel htmlFor="upd-rec">
                Follow-Up Recommendations (optional)
              </FieldLabel>
              <Textarea
                id="upd-rec"
                value={followUp}
                onChange={(e) => setFollowUp(e.target.value)}
                placeholder="Any gentle schedule or care continuity notes for the next visit..."
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 rounded-lg border border-[#0d0c22] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#0d0c22] cursor-pointer hover:bg-[#faf9fb]">
                <FileUp className="h-4 w-4" />
                <span>{uploading ? "Uploading..." : "Attach Report / Note"}</span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  onChange={handleAttachmentUpload}
                  className="hidden"
                />
              </label>
              {attachmentPaths.length > 0 && (
                <Badge variant="sage">
                  {attachmentPaths.length} attachment(s) ready
                </Badge>
              )}
            </div>

            <Button type="submit" variant="primary" disabled={busy}>
              {busy ? "Publishing Update..." : "Send Family Care Update"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
