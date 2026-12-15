"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";

interface ProDoc {
  id: string;
  document_type: string;
  file_name: string;
  storage_path: string;
  verification_status: string;
  rejection_reason: string | null;
}

export function AdminProReviewActions({
  professionalId,
  currentStatus,
  documents,
}: {
  professionalId: string;
  currentStatus: string;
  documents: ProDoc[];
}) {
  const router = useRouter();
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function viewDocument(storagePath: string) {
    setError(null);
    const res = await fetch(
      `/api/storage/signed-url?bucket=professional-docs&path=${encodeURIComponent(
        storagePath
      )}`
    );
    const data = await res.json();
    if (!res.ok || !data.signedUrl) {
      setError("Unable to open signed document link.");
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function reviewDocument(
    documentId: string,
    verificationStatus: "verified" | "rejected"
  ) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/professionals/${professionalId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "review_document",
          documentId,
          verificationStatus,
          rejectionReason: verificationStatus === "rejected" ? reason : undefined,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Document update failed.");
        return;
      }
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function reviewProfessional(
    verificationStatus: "under_verification" | "approved" | "rejected" | "suspended"
  ) {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/professionals/${professionalId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "review_professional",
          verificationStatus,
          rejectionReason:
            verificationStatus === "rejected" || verificationStatus === "suspended"
              ? reason
              : undefined,
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        setError(d.error || "Update failed.");
        return;
      }
      setMessage(`Care Partner status updated to ${verificationStatus}.`);
      setReason("");
      router.refresh();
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
      {message && (
        <div className="rounded-lg border border-[#d8d6d5] bg-[#faf9fb] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Uploaded KYC &amp; Credentials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {documents.length === 0 ? (
            <p className="text-sm text-[#6e6d7a]">No documents uploaded.</p>
          ) : (
            documents.map((doc) => (
              <div
                key={doc.id}
                className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#0d0c22]">
                      {doc.document_type}
                    </span>
                    <Badge
                      variant={
                        doc.verification_status === "verified"
                          ? "success"
                          : doc.verification_status === "rejected"
                            ? "error"
                            : "warning"
                      }
                    >
                      {doc.verification_status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#524b63]">{doc.file_name}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => viewDocument(doc.storage_path)}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Inspect File</span>
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={busy}
                    onClick={() => reviewDocument(doc.id, "verified")}
                  >
                    Mark Verified
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={busy}
                    onClick={() => reviewDocument(doc.id, "rejected")}
                  >
                    Reject Doc
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            Final Care Partner Approval ({currentStatus.replace("_", " ")})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <FieldLabel htmlFor="pro-reason">
              Notes / Rejection Reason (required if rejecting or suspending)
            </FieldLabel>
            <Input
              id="pro-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Missing registration document or verified via nursing council"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => reviewProfessional("under_verification")}
            >
              Mark Under Verification
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={busy}
              onClick={() => reviewProfessional("approved")}
            >
              Approve Care Partner
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              onClick={() => reviewProfessional("rejected")}
            >
              Reject Application
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={busy}
              onClick={() => reviewProfessional("suspended")}
            >
              Suspend Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
