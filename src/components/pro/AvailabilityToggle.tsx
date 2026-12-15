"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function AvailabilityToggle({
  initialAvailable,
  isApproved,
}: {
  initialAvailable: boolean;
  isApproved: boolean;
}) {
  const router = useRouter();
  const [available, setAvailable] = useState(initialAvailable);
  const [saving, setSaving] = useState(false);

  async function toggle() {
    if (!isApproved) return;
    setSaving(true);
    try {
      const res = await fetch("/api/pro/availability", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAvailable: !available }),
      });
      if (res.ok) {
        setAvailable((prev) => !prev);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex items-center justify-between rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4">
      <div>
        <p className="text-sm font-semibold text-[#0d0c22]">
          Assignment Availability
        </p>
        <p className="text-xs text-[#524b63]">
          {isApproved
            ? available
              ? "Available for Kanpur care coordinator assignments"
              : "Currently paused — you will not receive new assignments"
            : "Unlocks after administrator approval"}
        </p>
      </div>
      <Button
        type="button"
        variant={available ? "primary" : "outline"}
        size="sm"
        disabled={!isApproved || saving}
        onClick={toggle}
      >
        {available ? "Available" : "Paused"}
      </Button>
    </div>
  );
}
