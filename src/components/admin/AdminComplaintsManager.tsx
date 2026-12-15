"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ComplaintRow {
  id: string;
  category: string;
  severity: string;
  description: string;
  status: string;
  resolution_notes: string | null;
}

interface SupportRow {
  id: string;
  name: string;
  phone: string;
  request_type: string;
  message: string;
  status: string;
  resolution_note: string | null;
}

export function AdminComplaintsManager({
  complaints,
  supportRequests,
}: {
  complaints: ComplaintRow[];
  supportRequests: SupportRow[];
}) {
  const router = useRouter();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  async function updateComplaint(id: string, status: string) {
    setBusyId(id);
    try {
      await fetch("/api/admin/complaints", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "complaint",
          id,
          status,
          resolutionNotes: notes[id] || undefined,
        }),
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function updateSupport(id: string, status: string) {
    setBusyId(id);
    try {
      await fetch("/api/admin/complaints", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "support",
          id,
          status,
          resolutionNote: notes[id] || undefined,
        }),
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="tracking-tight text-2xl font-semibold text-[#0d0c22]">
          Customer Complaints
        </h2>
        {complaints.length === 0 ? (
          <p className="text-sm text-[#6e6d7a]">No complaints logged.</p>
        ) : (
          complaints.map((c) => (
            <div
              key={c.id}
              className="rounded-[12px] border border-[#e7e7e9] bg-[#FFFFFF] p-4 space-y-3 text-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0d0c22]">
                  {c.category} ({c.severity})
                </span>
                <Badge variant={c.status === "resolved" ? "success" : "warning"}>
                  {c.status}
                </Badge>
              </div>
              <p className="text-[#0d0c22]">{c.description}</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={notes[c.id] ?? c.resolution_notes ?? ""}
                  onChange={(e) =>
                    setNotes((p) => ({ ...p, [c.id]: e.target.value }))
                  }
                  placeholder="Resolution notes..."
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={busyId === c.id}
                  onClick={() => updateComplaint(c.id, "investigating")}
                >
                  Investigating
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={busyId === c.id}
                  onClick={() => updateComplaint(c.id, "resolved")}
                >
                  Mark Resolved
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-3">
        <h2 className="tracking-tight text-2xl font-semibold text-[#0d0c22]">
          Public Contact &amp; Support Inquiries
        </h2>
        {supportRequests.length === 0 ? (
          <p className="text-sm text-[#6e6d7a]">No public inquiries yet.</p>
        ) : (
          supportRequests.map((s) => (
            <div
              key={s.id}
              className="rounded-[12px] border border-[#e7e7e9] bg-[#FFFFFF] p-4 space-y-3 text-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0d0c22] tabular-nums">
                  {s.name} · {s.phone} ({s.request_type})
                </span>
                <Badge variant={s.status === "resolved" ? "success" : "info"}>
                  {s.status}
                </Badge>
              </div>
              <p className="text-[#0d0c22]">{s.message}</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={notes[s.id] ?? s.resolution_note ?? ""}
                  onChange={(e) =>
                    setNotes((p) => ({ ...p, [s.id]: e.target.value }))
                  }
                  placeholder="Coordinator follow-up note..."
                />
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  disabled={busyId === s.id}
                  onClick={() => updateSupport(s.id, "resolved")}
                >
                  Mark Resolved
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
